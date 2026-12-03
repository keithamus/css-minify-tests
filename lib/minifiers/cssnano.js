/**
 * @file Creates a genericized "minify" function for cssnano.
 */

import autoprefixer from 'autoprefixer';
import cssnano from 'cssnano';
/* eslint-disable-next-line import-x/extensions */
import advancedPreset from 'cssnano/presets/advanced';
import postcss from 'postcss';

const processor = postcss([
  cssnano({
    preset: advancedPreset,
    disable: [
      // Removes @font-face declarations that are commonly used in other files
      'discardUnused',
      // Deletes duplicate keyframes and redirects keyframe references
      'mergeIdents',
      // Replaces keyframe names with "a"
      'reduceIdents',
      // Changes `z-index: 5000` to `z-index: 1`
      'zindex'
    ]
  }),
  autoprefixer
]);

/**
 * Minifies a string of CSS using cssnano and Post-CSS.
 *
 * @param  {string}          source  Unminified CSS
 * @return {Promise<string>}         Minified CSS
 */
export default async function minify (source) {
  const result = await processor.process(source, { from: undefined });
  return result.css;
}
