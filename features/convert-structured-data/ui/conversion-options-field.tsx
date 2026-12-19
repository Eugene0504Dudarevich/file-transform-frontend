import { ConversionFormatsResponse } from '../types';
import { Button } from '@/shared/ui/button';
import { Select } from '@/shared/ui/select';

type ConversionOptionsFieldProps = {
  conversionFormats: ConversionFormatsResponse;
};

export const ConversionOptionsField = ({
  conversionFormats,
}: ConversionOptionsFieldProps) => {
  const options = conversionFormats.formats.map((format) => ({
    label: format.toUpperCase(),
    value: format,
  }));

  return (
    <section className="rounded-xl border border-slate-100 bg-white p-5">
      <h2 className="text-sm font-semibold text-brand-navy">
        2. Configure conversion
      </h2>
      <div className="mt-5">
        <Select
          label="Convert to"
          name="targetFormat"
          defaultValue={conversionFormats.formats[0] ?? ''}
          options={options}
          labelClassName="mb-1.5 block text-[10px] text-muted"
          className="h-9 rounded-md px-2 text-xs"
        />
      </div>
      <div className="mt-5">
        <p className="text-[10px] text-muted">Supported formats</p>
        <p className="mt-1.5 text-[10px] font-semibold text-slate-700">
          {conversionFormats.formats
            .map((format) => format.toUpperCase())
            .join(' · ')}
        </p>
      </div>
      <p className="mt-4 text-[10px] leading-4 text-muted">
        The target must differ from the source format.
      </p>
      <Button
        type="submit"
        className="mt-3 h-9 w-full justify-start rounded-md px-3 text-left text-[10px] font-semibold"
      >
        Convert file
      </Button>
    </section>
  );
};
