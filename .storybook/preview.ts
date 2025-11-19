import type { Preview } from '@storybook/nextjs'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    viewport: {
      viewports: {
        smallPhone: {
          name: 'Small Phone',
          styles: {
            width: '320px',
            height: '568px',
          },
        },
      },
    },
  },
};

export default preview;