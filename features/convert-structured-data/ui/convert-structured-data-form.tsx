import { ConversionFormatsResponse } from '../types';
import { ConversionOptionsField } from './conversion-options-field';
import { UploadFileField } from './upload-file-field';

type ConvertStructuredDataFormProps = {
  conversionFormats: ConversionFormatsResponse;
};

export const ConvertStructuredDataForm = ({
  conversionFormats,
}: ConvertStructuredDataFormProps) => (
  <form encType="multipart/form-data">
    <div className="grid min-w-0 grid-cols-1 items-stretch gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <UploadFileField formats={conversionFormats.formats} />
      <ConversionOptionsField conversionFormats={conversionFormats} />
    </div>
  </form>
);
