import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import babel from '@rollup/plugin-babel';

export default {
  // 入口
  input: 'src/index.js',

  // 出口
  output: [
    // ES module
    {
      format: 'es',
      file: 'dist/index.esm.js',
    },
    // CommonJS
    {
      format: 'cjs',
      file: 'dist/index.cjs.js',
    },
  ],

  plugins: [
    // 识别 npm 包
    resolve(),
    // 转 commonjs 为 esm
    commonjs(),
    // babel 转译
    babel({
      babelHelpers: 'bundled',
      presets: ['@babel/preset-env'],
      exclude: 'node_modules/**',
    }),
  ],
};