import { AppIcon } from '@/shared/ui/app-icon';

type UploadFileFieldProps = {
  formats: string[];
};

export const UploadFileField = ({ formats }: UploadFileFieldProps) => {
  const acceptedExtensions = formats.map((format) => `.${format}`).join(',');
  const acceptedFormatsLabel = formats
    .map((format) => format.toUpperCase())
    .join(', ');

  return (
    <section className="rounded-xl border border-slate-100 bg-white p-5">
      <h2 className="text-sm font-semibold text-brand-navy">
        1. Choose a file
      </h2>
      <p className="mt-1 text-[10px] text-muted">
        Select a structured data file to convert.
      </p>
      <label
        htmlFor="file"
        className="mt-5 flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/60 px-5 py-6 text-center hover:border-brand-primary"
      >
        <AppIcon name="upload" className="mb-2 size-6 text-brand-primary" />
        <span className="text-sm font-medium text-brand-navy">
          Drag and drop your file here
        </span>
        <span className="mt-1 text-[10px] text-muted">
          or browse files · {acceptedFormatsLabel}
        </span>
        <input
          required
          id="file"
          name="file"
          type="file"
          accept={acceptedExtensions}
          className="sr-only"
        />
      </label>
      <p className="mt-3 text-[10px] text-muted">No file selected</p>
    </section>
  );
};
