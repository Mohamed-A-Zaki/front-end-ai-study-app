import { createTheme, type MantineColorsTuple } from "@mantine/core";

/**
 * Monochrome design-system palette.
 * 0 = lightest, 9 = darkest. Used by Mantine components (primary = ink).
 */
const mono: MantineColorsTuple = [
  "#fafafa",
  "#f4f4f5",
  "#e4e4e7",
  "#d4d4d8",
  "#a1a1aa",
  "#71717a",
  "#3f3f46",
  "#27272a",
  "#18181b",
  "#09090b",
];

export const theme = createTheme({
  primaryColor: "mono",
  primaryShade: 9,
  colors: { mono },
  defaultRadius: "sm",
  fontFamily:
    'Inter, "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
  headings: {
    fontFamily:
      'Inter, "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
    fontWeight: "800",
  },
  components: {
    Button: {
      defaultProps: { radius: "sm" },
    },
    TextInput: {
      defaultProps: { radius: "sm" },
    },
    ActionIcon: {
      defaultProps: { radius: "sm" },
    },
    Checkbox: {
      defaultProps: { radius: "sm" },
    },
  },
});
