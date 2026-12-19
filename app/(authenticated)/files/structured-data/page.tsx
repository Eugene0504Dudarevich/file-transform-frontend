import { StructuredDataConversionView } from '@/views/structured-data-conversion';
import { getConversionFormats } from '@/features/convert-structured-data';

type StructuredDataPageProps = {
  searchParams: Promise<{
    error?: string;
  }>;
};

const StructuredDataPage = async ({
  searchParams,
}: StructuredDataPageProps) => {
  const [{ error }, conversionFormats] = await Promise.all([
    searchParams,
    getConversionFormats(),
  ]);

  return (
    <StructuredDataConversionView
      conversionFormats={conversionFormats}
      error={error}
    />
  );
};

export default StructuredDataPage;
