import type { Preview } from "@storybook/react-vite";
import "../src/styles/global.css"

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      // 접근성 애드온 기본값(필요시 조정)
      element: "#root",
      manual: false,
    },
    layout: "centered",
  },
};

export default preview;
