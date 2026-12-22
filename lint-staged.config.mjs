import path from 'node:path';

/**
 * The checks the pre-commit hook runs on the staged files.
 *
 * Jest finds the tests of a changed file through its imports. A module's
 * JavaScript doesn't import its template or style sheet, so a staged .html or
 * .css file is passed on as the module's .js file to run that module's tests.
 */
function relatedTestSource(file) {
  if (path.extname(file) === '.js') {
    return file;
  }
  const dir = path.dirname(file);
  return path.join(dir, `${path.basename(dir)}.js`);
}

export default {
  '**/*.{cls,cmp,component,css,html,js,json,md,page,trigger,xml,yaml,yml}': 'prettier --write --check',
  'src/**/*.js': 'eslint',
  'src/**/*.{css,html,js}': (files) => {
    const sources = [...new Set(files.map(relatedTestSource))].map((file) => JSON.stringify(file));
    return `jest --passWithNoTests --findRelatedTests ${sources.join(' ')}`;
  }
};
