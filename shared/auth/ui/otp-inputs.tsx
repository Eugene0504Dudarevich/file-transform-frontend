'use client';
import { ClipboardEvent, KeyboardEvent, useRef } from 'react';
import { Input } from '../../ui/input';
import { OTP_LENGTH } from '../lib/otp.constants';

type OtpInputsProps = {
  name?: string;
};

export const OtpInputs = ({ name = 'otpCode' }: OtpInputsProps) => {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const handleChange = (index: number, value: string): void => {
    writeDigits(index, value);
  };

  const handleKeyDown = (
    index: number,
    event: KeyboardEvent<HTMLInputElement>,
  ): void => {
    if (event.key === 'Backspace' && !event.currentTarget.value && index > 0) {
      event.preventDefault();

      const previousInput = inputRefs.current[index - 1];

      if (previousInput) {
        previousInput.value = '';
        previousInput.focus();
      }

      return;
    }

    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      focusInput(index - 1);

      return;
    }

    if (event.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      event.preventDefault();
      focusInput(index + 1);
    }
  };

  const handlePaste = (
    index: number,
    event: ClipboardEvent<HTMLInputElement>,
  ) => {
    event.preventDefault();
    writeDigits(index, event.clipboardData.getData('text'));
  };

  const focusInput = (index: number): void => {
    inputRefs.current[index]?.focus();
  };

  const writeDigits = (index: number, value: string) => {
    const digits = value.replace(/\D/g, '');

    if (!digits) {
      const input = inputRefs.current[index];

      if (input) {
        input.value = '';
      }

      return;
    }

    const availableDigits = digits.slice(0, OTP_LENGTH - index);

    availableDigits.split('').forEach((digit, offset) => {
      const input = inputRefs.current[index + offset];

      if (input) {
        input.value = digit;
      }
    });

    const nextIndex = Math.min(index + availableDigits.length, OTP_LENGTH - 1);

    focusInput(nextIndex);
  };

  return (
    <div
      className="grid grid-cols-6 gap-3"
      aria-label="One-time verification code"
    >
      {Array.from({ length: OTP_LENGTH }, (_, index) => (
        <Input
          required
          key={index}
          ref={(element) => {
            inputRefs.current[index] = element;
          }}
          label={`Verification code digit ${index + 1}`}
          labelClassName="sr-only"
          name={name}
          type="password"
          inputMode="numeric"
          pattern="[0-9]"
          maxLength={1}
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          aria-label={`Verification code digit ${index + 1}`}
          className="h-14 w-full px-0 text-center text-xl font-semibold"
          onChange={(event) => {
            handleChange(index, event.currentTarget.value);
          }}
          onKeyDown={(event) => {
            handleKeyDown(index, event);
          }}
          onPaste={(event) => {
            handlePaste(index, event);
          }}
        />
      ))}
    </div>
  );
};
