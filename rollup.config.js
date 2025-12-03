import typescript from '@rollup/plugin-typescript';
import commonjs from '@rollup/plugin-commonjs';
import resolve from '@rollup/plugin-node-resolve';
import babel from '@rollup/plugin-babel';
import terser from '@rollup/plugin-terser';
import json from '@rollup/plugin-json';
import serve from 'rollup-plugin-serve';

const dev = process.env.ROLLUP_WATCH;

const plugins = [
  resolve(),
  commonjs(),
  typescript({
    declaration: false,
    declarationMap: false,
    sourceMap: dev ? true : false,
  }),
  json(),
  babel({
    babelHelpers: 'bundled',
    exclude: 'node_modules/**',
  }),
  ...(dev
    ? [
        serve({
          contentBase: ['dist'],
          host: '0.0.0.0',
          port: 5000,
          headers: {
            'Access-Control-Allow-Origin': '*',
          },
        }),
      ]
    : [terser()]),
];

export default {
  input: 'src/quick-info-card.ts',
  output: {
    file: 'dist/quick-info-card.js',
    format: 'es',
    sourcemap: dev ? true : false,
    inlineDynamicImports: true,
  },
  plugins,
};
