import {
  ConvertStructuredDataForm,
  ConversionFormatsResponse,
} from '@/features/convert-structured-data';
import { SupportedConversionsCard } from './supported-conversions-card';
import { formatListToText, getConversionErrorMessage } from '../lib';

type StructuredDataConversionViewProps = {
  conversionFormats: ConversionFormatsResponse;
  error?: string;
};

export const StructuredDataConversionView = ({
  conversionFormats,
  error,
}: StructuredDataConversionViewProps) => {
  const errorMessage = getConversionErrorMessage(
    error,
    conversionFormats.formats,
  );
  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-7 sm:px-8 sm:py-8">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-brand-navy sm:text-3xl">
          Convert structured data
        </h1>
        <p className="mt-1 text-xs leading-5 text-muted">
          Upload a {formatListToText(conversionFormats.formats)} file and choose
          an output format.
        </p>
      </header>
      {errorMessage && (
        <div
          role="alert"
          className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {errorMessage}
        </div>
      )}
      <ConvertStructuredDataForm conversionFormats={conversionFormats} />
      <SupportedConversionsCard conversionFormats={conversionFormats} />
    </main>
  );
};
