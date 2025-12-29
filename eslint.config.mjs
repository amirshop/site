// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs';
import prettier from 'eslint-config-prettier';

export default withNuxt(
  // Disable ESLint formatting rules in favor of Prettier
  prettier
);
