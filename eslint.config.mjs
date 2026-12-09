import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import featureSliced from '@conarti/eslint-plugin-feature-sliced';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,

  featureSliced({
    layers: [
      { name: 'shared', hasSlices: false },
      'entities',
      'features',
      'widgets',
      'views',
      { name: 'app', hasSlices: false },
    ],
    layerSlices: {
      allowTypeImports: false,
    },
    publicApi: {
      level: 'slices',
    },
    sortImports: false,
  }),

  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'coverage/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),

  // Keep this last to disable conflicting formatting rules
  // and enable Prettier as an ESLint rule.
  eslintPluginPrettierRecommended,
]);

export default eslintConfig;
