import { formatListToText } from './format-list-to-text';

export const getConversionErrorMessage = (
  error: string | undefined,
  formats: string[],
): string | null => {
  switch (error) {
    case 'NO_FILE':
      return 'Please select a file to convert.';
    case 'UNSUPPORTED_SOURCE_FORMAT':
      return `This file format is not supported. Please select a ${formatListToText(formats)} file.`;
    case 'INVALID_TARGET_FORMAT':
      return 'Please select a valid target format.';
    case 'UNSUPPORTED_CONVERSION':
      return 'This conversion is not supported. Please choose another output format.';
    case 'CONVERSION_FAILED':
      return 'The file could not be converted. Please check the file contents and try again.';

    default:
      return null;
  }
};
