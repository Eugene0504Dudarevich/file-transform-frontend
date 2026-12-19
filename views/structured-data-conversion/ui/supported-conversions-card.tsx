import { ConversionFormatsResponse } from '@/features/convert-structured-data';
import { formatListToText } from '../lib';

type SupportedConversionsCardProps = {
  conversionFormats: ConversionFormatsResponse;
};

const formatLabel = (format: string) => format.toUpperCase();

export const SupportedConversionsCard = ({
  conversionFormats,
}: SupportedConversionsCardProps) => {
  const { conversions, formats } = conversionFormats;
  return (
    <section className="mt-4 rounded-xl border border-slate-100 bg-white px-5 py-5 sm:px-6">
      <h2 className="text-sm font-semibold leading-5 text-brand-navy">
        Supported structured-data conversions
      </h2>
      <p className="mt-2 text-[10px] leading-4 text-muted">
        Convert between {formatListToText(formats)}. The API validates input
        structure and applies configured file-size limits.
      </p>
      <div className="mt-3">
        <p className="text-[10px] text-muted">Supported conversions</p>
        <ul className="mt-2 grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-x-5 gap-y-3">
          {conversions.map(({ sourceFormat, targetFormat }) => (
            <li
              key={`${sourceFormat}-${targetFormat}`}
              className="flex items-center justify-between gap-3 text-sm font-medium text-slate-800"
            >
              <span className="whitespace-nowrap">
                {formatLabel(sourceFormat)} → {formatLabel(targetFormat)}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-4 text-[10px] leading-4 text-muted">
        Your converted file is returned as a download. The API does not expose a
        persistent file library.
      </p>
    </section>
  );
};
