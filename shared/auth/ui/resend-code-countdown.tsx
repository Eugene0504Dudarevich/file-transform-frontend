'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { CODE_RESEND_INTERVAL_SECONDS } from '../lib/otp.constants';

type ResendCodeCountdownProps = {
  attemptId?: string;
  sentAt: string | number;
};

const getRemainingSeconds = (sentAtTimestamp: number): number => {
  const expiresAt = sentAtTimestamp + CODE_RESEND_INTERVAL_SECONDS * 1000;

  return Math.max(0, Math.ceil(expiresAt - Date.now()) / 1000);
};

const formatTime = (totalSeconds: number): string => {
  const wholeSeconds = Math.max(0, Math.ceil(totalSeconds));
  const minutes = Math.floor(wholeSeconds / 60);
  const seconds = wholeSeconds % 60;

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

export const ResendCodeCountdown = ({
  attemptId = '',
  sentAt,
}: ResendCodeCountdownProps) => {
  const router = useRouter();
  const pathname = usePathname();

  const hasNavigated = useRef(false);

  const [remainingSeconds, setRemainingSeconds] = useState(
    CODE_RESEND_INTERVAL_SECONDS,
  );

  useEffect(() => {
    const sentAtTimestamp = Number(sentAt);

    const updateRemainingTime = () => {
      const remaining = Number.isFinite(sentAtTimestamp)
        ? getRemainingSeconds(sentAtTimestamp)
        : 0;

      setRemainingSeconds(remaining);

      if (remaining === 0 && !hasNavigated.current) {
        hasNavigated.current = true;

        const searchParams = new URLSearchParams(window.location.search);

        searchParams.set('attemptId', attemptId);
        searchParams.set('resendAvailable', '1');
        searchParams.delete('sentAt');
        router.replace(`${pathname}?${searchParams.toString()}`, {
          scroll: false,
        });
      }
    };

    const timeoutId = window.setTimeout(updateRemainingTime, 0);
    const intervalId = window.setInterval(updateRemainingTime, 1000);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, [attemptId, pathname, router, sentAt]);

  if (remainingSeconds <= 0) return null;

  return (
    <p className="resend-countdown-active text-sm leading-6 text-muted">
      Resend code in {formatTime(remainingSeconds)}
    </p>
  );
};
