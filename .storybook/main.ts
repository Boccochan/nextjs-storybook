import type { StorybookConfig } from '@storybook/nextjs';

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@storybook/addon-docs",
    "@storybook/addon-onboarding",
    "@storybook/addon-a11y"
    // "@storybook/addon-vitest", // Vitestを使用する場合はコメントを外してください（@storybook/nextjs-viteが必要）
    // "@chromatic-com/storybook", // Chromaticを使用する場合はコメントを外してください
  ],
  "framework": {
    "name": "@storybook/nextjs",
    "options": {
      nextConfigPath: "../next.config.ts"
    }
  },
  "staticDirs": [
    "..\\public"
  ],
  typescript: {
    check: false,
    reactDocgen: "react-docgen-typescript",
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      propFilter: (prop) => (prop.parent ? !/node_modules/.test(prop.parent.fileName) : true),
    },
  },
};
export default config;