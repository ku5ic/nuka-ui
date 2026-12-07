import type { Meta, StoryObj } from "@storybook/react";
import { Eyebrow } from "@nuka/components/Eyebrow";
import { Heading } from "@nuka/components/Heading";
import { Stack } from "@nuka/components/Stack";
import { Text } from "@nuka/components/Text";

const meta = {
  title: "Typography/Eyebrow",
  component: Eyebrow,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    as: {
      control: "select",
      options: ["p", "span"],
    },
    color: {
      control: "select",
      options: [
        "base",
        "muted",
        "subtle",
        "inverse",
        "disabled",
        "accent",
        "danger",
        "success",
        "warning",
      ],
    },
    weight: {
      control: "select",
      options: [
        "thin",
        "extralight",
        "light",
        "regular",
        "medium",
        "semibold",
        "bold",
        "extrabold",
        "black",
      ],
    },
  },
} satisfies Meta<typeof Eyebrow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Category",
  },
  parameters: {
    docs: {
      source: {
        code: "<Eyebrow>Category</Eyebrow>",
      },
    },
  },
};

export const Colors: Story = {
  render: () => (
    <Stack gap="md">
      <Eyebrow color="muted">Muted (default)</Eyebrow>
      <Eyebrow color="base">Base</Eyebrow>
      <Eyebrow color="subtle">Subtle</Eyebrow>
      <div className="p-(--space-3) bg-(--nuka-bg-emphasis) rounded-(--radius-md)">
        <Eyebrow color="inverse">Inverse</Eyebrow>
      </div>
      <Eyebrow color="disabled">Disabled</Eyebrow>
      <Eyebrow color="accent">Accent</Eyebrow>
      <Eyebrow color="danger">Danger</Eyebrow>
      <Eyebrow color="success">Success</Eyebrow>
      <Eyebrow color="warning">Warning</Eyebrow>
    </Stack>
  ),
  parameters: {
    // The disabled swatch is exempt from contrast (WCAG 1.4.3 inactive UI);
    // axe skips only that element, every other swatch is still checked.
    a11y: {
      context: { exclude: ['[class*="text-(--nuka-text-disabled)"]'] },
    },
    docs: {
      source: {
        code: `
<Eyebrow color="muted">Muted (default)</Eyebrow>
<Eyebrow color="base">Base</Eyebrow>
<Eyebrow color="subtle">Subtle</Eyebrow>
<div className="p-(--space-3) bg-(--nuka-bg-emphasis) rounded-(--radius-md)">
  <Eyebrow color="inverse">Inverse</Eyebrow>
</div>
<Eyebrow color="disabled">Disabled</Eyebrow>
<Eyebrow color="accent">Accent</Eyebrow>
<Eyebrow color="danger">Danger</Eyebrow>
<Eyebrow color="success">Success</Eyebrow>
<Eyebrow color="warning">Warning</Eyebrow>
        `.trim(),
      },
    },
  },
};

export const Weights: Story = {
  render: () => (
    <Stack gap="md">
      <Eyebrow weight="regular">Regular</Eyebrow>
      <Eyebrow weight="medium">Medium</Eyebrow>
      <Eyebrow weight="semibold">Semibold (default)</Eyebrow>
      <Eyebrow weight="bold">Bold</Eyebrow>
      <Eyebrow weight="extrabold">Extrabold</Eyebrow>
    </Stack>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Eyebrow exposes the full nine-value weight scale per the typography contract. The most common choices are medium, semibold, and bold; others are available for editorial treatments. Thin and light weights render subtly in uppercase and may be hard to read at the xs font size.",
      },
      source: {
        code: `
<Eyebrow weight="regular">Regular</Eyebrow>
<Eyebrow weight="medium">Medium</Eyebrow>
<Eyebrow weight="semibold">Semibold (default)</Eyebrow>
<Eyebrow weight="bold">Bold</Eyebrow>
<Eyebrow weight="extrabold">Extrabold</Eyebrow>
        `.trim(),
      },
    },
  },
};

export const AsSpan: Story = {
  name: "As Span",
  render: () => (
    <Text>
      <Eyebrow as="span">Inline eyebrow</Eyebrow> followed by body text.
    </Text>
  ),
  parameters: {
    docs: {
      source: {
        code: `
<Text>
  <Eyebrow as="span">Inline eyebrow</Eyebrow> followed by body text.
</Text>
        `.trim(),
      },
    },
  },
};

export const PageHeader: Story = {
  name: "Pattern: Page Header",
  render: () => (
    <Stack gap="sm" className="max-w-lg">
      <Eyebrow color="accent">Announcing v2.0</Eyebrow>
      <Heading as="h1" size={{ base: "2xl", md: "4xl" }}>
        The next generation of nuka-ui
      </Heading>
      <Text color="muted" size="lg">
        A complete rewrite with responsive props, font family tokens, and
        server-safe components.
      </Text>
    </Stack>
  ),
  parameters: {
    docs: {
      source: {
        code: `
<Eyebrow color="accent">Announcing v2.0</Eyebrow>
<Heading as="h1" size={{ base: "2xl", md: "4xl" }}>
  The next generation of nuka-ui
</Heading>
<Text color="muted" size="lg">
  A complete rewrite with responsive props, font family tokens,
  and server-safe components.
</Text>
        `.trim(),
      },
    },
  },
};
