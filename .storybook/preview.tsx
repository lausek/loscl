import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { createDecorator, definePreview } from "storybook-solidjs-vite";
import { LosclProvider } from "../src/components/LosclProvider";
import "../src/styles/fonts.css";
import "../src/styles/index.css";

const withTheme = createDecorator((Story, context) => {
  if (context.parameters.ownProvider) return Story();
  return <LosclProvider mode={context.globals.theme}>{Story()}</LosclProvider>;
});

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  decorators: [withTheme],
  // The test run sets VITE_THEME to check every story in both themes.
  initialGlobals: { theme: import.meta.env.VITE_THEME ?? "light" },
  globalTypes: {
    theme: {
      description: "Theme",
      toolbar: {
        icon: "contrast",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },
  parameters: {
    a11y: { test: "error" },
    backgrounds: { disable: true },
  },
});
