type ConversionFormat = string;

type Conversion = {
  sourceFormat: ConversionFormat;
  targetFormat: ConversionFormat;
};

export type ConversionFormatsResponse = {
  formats: ConversionFormat[];
  conversions: Conversion[];
};
