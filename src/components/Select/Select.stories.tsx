import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, screen, waitFor, within } from "storybook/test";
import { Button } from "@nuka/components/Button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@nuka/components/Dialog";
import { Select } from "@nuka/components/Select/Select";
import { SelectTrigger } from "@nuka/components/Select/SelectTrigger";
import { SelectContent } from "@nuka/components/Select/SelectContent";
import { SelectItem } from "@nuka/components/Select/SelectItem";
import { SelectSeparator } from "@nuka/components/Select/SelectSeparator";
import { FormField } from "@nuka/components/FormField";
import { Label } from "@nuka/components/Label";
import { Stack } from "@nuka/components/Stack";
import { Text } from "@nuka/components/Text";

const meta: Meta = {
  title: "Forms/Inputs/Select",
  component: Select,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<div className="w-64">
  <Select>
    <SelectTrigger placeholder="Choose an option" />
    <SelectContent>
      <SelectItem value="a">Option A</SelectItem>
      <SelectItem value="b">Option B</SelectItem>
      <SelectItem value="c">Option C</SelectItem>
    </SelectContent>
  </Select>
</div>
        `.trim(),
      },
    },
  },
  render: () => (
    <div className="w-64">
      <Select>
        <SelectTrigger placeholder="Choose an option" />
        <SelectContent>
          <SelectItem value="a">Option A</SelectItem>
          <SelectItem value="b">Option B</SelectItem>
          <SelectItem value="c">Option C</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

export const WithDefaultValue: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<div className="w-64">
  <Select defaultValue="b">
    <SelectTrigger placeholder="Choose an option" />
    <SelectContent>
      <SelectItem value="a">Option A</SelectItem>
      <SelectItem value="b">Option B</SelectItem>
      <SelectItem value="c">Option C</SelectItem>
    </SelectContent>
  </Select>
</div>
        `.trim(),
      },
    },
  },
  render: () => (
    <div className="w-64">
      <Select defaultValue="b">
        <SelectTrigger placeholder="Choose an option" />
        <SelectContent>
          <SelectItem value="a">Option A</SelectItem>
          <SelectItem value="b">Option B</SelectItem>
          <SelectItem value="c">Option C</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

function ControlledSelect() {
  const [value, setValue] = React.useState("a");
  return (
    <Stack direction="column" gap="sm" className="w-64">
      <Select value={value} onValueChange={setValue}>
        <SelectTrigger placeholder="Choose an option" />
        <SelectContent>
          <SelectItem value="a">Option A</SelectItem>
          <SelectItem value="b">Option B</SelectItem>
          <SelectItem value="c">Option C</SelectItem>
        </SelectContent>
      </Select>
      <Text size="sm" color="muted">
        Selected: {value}
      </Text>
    </Stack>
  );
}

export const Controlled: Story = {
  parameters: {
    docs: {
      source: {
        code: `
function Example() {
  const [value, setValue] = React.useState("a");
  return (
    <Stack direction="column" gap="sm" className="w-64">
      <Select value={value} onValueChange={setValue}>
        <SelectTrigger placeholder="Choose an option" />
        <SelectContent>
          <SelectItem value="a">Option A</SelectItem>
          <SelectItem value="b">Option B</SelectItem>
          <SelectItem value="c">Option C</SelectItem>
        </SelectContent>
      </Select>
      <Text size="sm" color="muted">Selected: {value}</Text>
    </Stack>
  );
}
        `.trim(),
      },
    },
  },
  render: () => <ControlledSelect />,
};

export const AllSizes: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<Stack direction="column" gap="md" className="w-64">
  <div>
    <Label htmlFor="sm-select">Small</Label>
    <Select>
      <SelectTrigger id="sm-select" size="sm" placeholder="Small" />
      <SelectContent>
        <SelectItem value="a">Option A</SelectItem>
        <SelectItem value="b">Option B</SelectItem>
      </SelectContent>
    </Select>
  </div>
  <div>
    <Label htmlFor="md-select">Medium</Label>
    <Select>
      <SelectTrigger id="md-select" size="md" placeholder="Medium" />
      <SelectContent>
        <SelectItem value="a">Option A</SelectItem>
        <SelectItem value="b">Option B</SelectItem>
      </SelectContent>
    </Select>
  </div>
  <div>
    <Label htmlFor="lg-select">Large</Label>
    <Select>
      <SelectTrigger id="lg-select" size="lg" placeholder="Large" />
      <SelectContent>
        <SelectItem value="a">Option A</SelectItem>
        <SelectItem value="b">Option B</SelectItem>
      </SelectContent>
    </Select>
  </div>
</Stack>
        `.trim(),
      },
    },
  },
  render: () => (
    <Stack direction="column" gap="md" className="w-64">
      <div>
        <Label htmlFor="sm-select">Small</Label>
        <Select>
          <SelectTrigger id="sm-select" size="sm" placeholder="Small" />
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
            <SelectItem value="b">Option B</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="md-select">Medium</Label>
        <Select>
          <SelectTrigger id="md-select" size="md" placeholder="Medium" />
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
            <SelectItem value="b">Option B</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="lg-select">Large</Label>
        <Select>
          <SelectTrigger id="lg-select" size="lg" placeholder="Large" />
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
            <SelectItem value="b">Option B</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </Stack>
  ),
};

export const AllIntents: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<Stack direction="column" gap="md" className="w-64">
  <div>
    <Label htmlFor="default-select">Default</Label>
    <Select>
      <SelectTrigger id="default-select" intent="default" placeholder="Default" />
      <SelectContent>
        <SelectItem value="a">Option A</SelectItem>
      </SelectContent>
    </Select>
  </div>
  <div>
    <Label htmlFor="danger-select">Danger</Label>
    <Select>
      <SelectTrigger id="danger-select" intent="danger" placeholder="Danger" />
      <SelectContent>
        <SelectItem value="a">Option A</SelectItem>
      </SelectContent>
    </Select>
  </div>
  <div>
    <Label htmlFor="success-select">Success</Label>
    <Select>
      <SelectTrigger id="success-select" intent="success" placeholder="Success" />
      <SelectContent>
        <SelectItem value="a">Option A</SelectItem>
      </SelectContent>
    </Select>
  </div>
  <div>
    <Label htmlFor="warning-select">Warning</Label>
    <Select>
      <SelectTrigger id="warning-select" intent="warning" placeholder="Warning" />
      <SelectContent>
        <SelectItem value="a">Option A</SelectItem>
      </SelectContent>
    </Select>
  </div>
</Stack>
        `.trim(),
      },
    },
  },
  render: () => (
    <Stack direction="column" gap="md" className="w-64">
      <div>
        <Label htmlFor="default-select">Default</Label>
        <Select>
          <SelectTrigger
            id="default-select"
            intent="default"
            placeholder="Default"
          />
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="danger-select">Danger</Label>
        <Select>
          <SelectTrigger
            id="danger-select"
            intent="danger"
            placeholder="Danger"
          />
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="success-select">Success</Label>
        <Select>
          <SelectTrigger
            id="success-select"
            intent="success"
            placeholder="Success"
          />
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="warning-select">Warning</Label>
        <Select>
          <SelectTrigger
            id="warning-select"
            intent="warning"
            placeholder="Warning"
          />
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </Stack>
  ),
};

export const Disabled: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<div className="w-64">
  <Select disabled>
    <SelectTrigger placeholder="Disabled select" />
    <SelectContent>
      <SelectItem value="a">Option A</SelectItem>
    </SelectContent>
  </Select>
</div>
        `.trim(),
      },
    },
  },
  render: () => (
    <div className="w-64">
      <Select disabled>
        <SelectTrigger placeholder="Disabled select" />
        <SelectContent>
          <SelectItem value="a">Option A</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

export const DisabledOption: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<div className="w-64">
  <Select>
    <SelectTrigger placeholder="Choose an option" />
    <SelectContent>
      <SelectItem value="a">Option A</SelectItem>
      <SelectItem value="b" disabled>
        Option B (disabled)
      </SelectItem>
      <SelectItem value="c">Option C</SelectItem>
    </SelectContent>
  </Select>
</div>
        `.trim(),
      },
    },
  },
  render: () => (
    <div className="w-64">
      <Select>
        <SelectTrigger placeholder="Choose an option" />
        <SelectContent>
          <SelectItem value="a">Option A</SelectItem>
          <SelectItem value="b" disabled>
            Option B (disabled)
          </SelectItem>
          <SelectItem value="c">Option C</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

export const WithSeparator: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<div className="w-64">
  <Select>
    <SelectTrigger placeholder="Choose a fruit" />
    <SelectContent>
      <SelectItem value="apple">Apple</SelectItem>
      <SelectItem value="banana">Banana</SelectItem>
      <SelectSeparator />
      <SelectItem value="carrot">Carrot</SelectItem>
      <SelectItem value="daikon">Daikon</SelectItem>
    </SelectContent>
  </Select>
</div>
        `.trim(),
      },
    },
  },
  render: () => (
    <div className="w-64">
      <Select>
        <SelectTrigger placeholder="Choose a fruit" />
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectSeparator />
          <SelectItem value="carrot">Carrot</SelectItem>
          <SelectItem value="daikon">Daikon</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

export const LongOptionList: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<div className="w-64">
  <Select>
    <SelectTrigger placeholder="Choose a country" />
    <SelectContent>
      <SelectItem value="ar">Argentina</SelectItem>
      <SelectItem value="au">Australia</SelectItem>
      <SelectItem value="br">Brazil</SelectItem>
      <SelectItem value="ca">Canada</SelectItem>
      <SelectItem value="de">Germany</SelectItem>
      <SelectItem value="fr">France</SelectItem>
      <SelectItem value="gb">United Kingdom</SelectItem>
      <SelectItem value="in">India</SelectItem>
      <SelectItem value="jp">Japan</SelectItem>
      <SelectItem value="kr">South Korea</SelectItem>
      <SelectItem value="mx">Mexico</SelectItem>
      <SelectItem value="us">United States</SelectItem>
    </SelectContent>
  </Select>
</div>
        `.trim(),
      },
    },
  },
  render: () => (
    <div className="w-64">
      <Select>
        <SelectTrigger placeholder="Choose a country" />
        <SelectContent>
          <SelectItem value="ar">Argentina</SelectItem>
          <SelectItem value="au">Australia</SelectItem>
          <SelectItem value="br">Brazil</SelectItem>
          <SelectItem value="ca">Canada</SelectItem>
          <SelectItem value="de">Germany</SelectItem>
          <SelectItem value="fr">France</SelectItem>
          <SelectItem value="gb">United Kingdom</SelectItem>
          <SelectItem value="in">India</SelectItem>
          <SelectItem value="jp">Japan</SelectItem>
          <SelectItem value="kr">South Korea</SelectItem>
          <SelectItem value="mx">Mexico</SelectItem>
          <SelectItem value="us">United States</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

export const InFormField: Story = {
  name: "Pattern: In FormField",
  parameters: {
    docs: {
      source: {
        code: `
<div className="w-80">
  <FormField
    id="country"
    error="Please select a country"
    hint="Where do you live?"
    required
  >
    <Label>Country</Label>
    <Select>
      <SelectTrigger placeholder="Select a country" intent="danger" />
      <SelectContent>
        <SelectItem value="us">United States</SelectItem>
        <SelectItem value="gb">United Kingdom</SelectItem>
        <SelectItem value="de">Germany</SelectItem>
      </SelectContent>
    </Select>
  </FormField>
</div>
        `.trim(),
      },
    },
  },
  render: () => (
    <div className="w-80">
      <FormField
        id="country"
        error="Please select a country"
        hint="Where do you live?"
        required
      >
        <Label>Country</Label>
        <Select>
          <SelectTrigger placeholder="Select a country" intent="danger" />
          <SelectContent>
            <SelectItem value="us">United States</SelectItem>
            <SelectItem value="gb">United Kingdom</SelectItem>
            <SelectItem value="de">Germany</SelectItem>
          </SelectContent>
        </Select>
      </FormField>
    </div>
  ),
};

function FilterFormExample() {
  const [country, setCountry] = React.useState("");
  const [language, setLanguage] = React.useState("");
  return (
    <Stack gap="md" className="w-[32rem]">
      <div className="flex-1">
        <Label htmlFor="filter-country">Country</Label>
        <Select
          value={country !== "" ? country : undefined}
          onValueChange={setCountry}
        >
          <SelectTrigger id="filter-country" placeholder="All countries" />
          <SelectContent>
            <SelectItem value="us">United States</SelectItem>
            <SelectItem value="gb">United Kingdom</SelectItem>
            <SelectItem value="de">Germany</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex-1">
        <Label htmlFor="filter-language">Language</Label>
        <Select
          value={language !== "" ? language : undefined}
          onValueChange={setLanguage}
        >
          <SelectTrigger id="filter-language" placeholder="All languages" />
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="de">German</SelectItem>
            <SelectItem value="fr">French</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </Stack>
  );
}

export const FilterForm: Story = {
  name: "Pattern: Filter Form",
  parameters: {
    docs: {
      source: {
        code: `
function Example() {
  const [country, setCountry] = React.useState("");
  const [language, setLanguage] = React.useState("");
  return (
    <Stack gap="md" className="w-[32rem]">
      <div className="flex-1">
        <Label htmlFor="filter-country">Country</Label>
        <Select
          value={country !== "" ? country : undefined}
          onValueChange={setCountry}
        >
          <SelectTrigger id="filter-country" placeholder="All countries" />
          <SelectContent>
            <SelectItem value="us">United States</SelectItem>
            <SelectItem value="gb">United Kingdom</SelectItem>
            <SelectItem value="de">Germany</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex-1">
        <Label htmlFor="filter-language">Language</Label>
        <Select
          value={language !== "" ? language : undefined}
          onValueChange={setLanguage}
        >
          <SelectTrigger id="filter-language" placeholder="All languages" />
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="de">German</SelectItem>
            <SelectItem value="fr">French</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </Stack>
  );
}
        `.trim(),
      },
    },
  },
  render: () => <FilterFormExample />,
};

export const InDialog: Story = {
  name: "Pattern: In a Dialog",
  parameters: {
    docs: {
      source: {
        code: `
<Dialog>
  <DialogTrigger asChild>
    <Button>Edit shipping</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogTitle>Edit shipping</DialogTitle>
    <FormField>
      <Label>Country</Label>
      <Select>
        <SelectTrigger placeholder="Choose a country" />
        <SelectContent>
          <SelectItem value="us">United States</SelectItem>
          <SelectItem value="gb">United Kingdom</SelectItem>
          <SelectItem value="de">Germany</SelectItem>
        </SelectContent>
      </Select>
    </FormField>
  </DialogContent>
</Dialog>
        `.trim(),
      },
    },
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Edit shipping</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Edit shipping</DialogTitle>
        <FormField>
          <Label>Country</Label>
          <Select>
            <SelectTrigger placeholder="Choose a country" />
            <SelectContent>
              <SelectItem value="us">United States</SelectItem>
              <SelectItem value="gb">United Kingdom</SelectItem>
              <SelectItem value="de">Germany</SelectItem>
            </SelectContent>
          </Select>
        </FormField>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Edit shipping" }),
    );
    const dialog = await screen.findByRole("dialog", { name: "Edit shipping" });
    await userEvent.click(
      within(dialog).getByRole("combobox", { name: /Country/ }),
    );

    // The option must be the topmost element where it is drawn, not the dialog.
    const option = await screen.findByRole("option", { name: "Germany" });
    const box = option.getBoundingClientRect();
    const topmost = document.elementFromPoint(
      box.left + box.width / 2,
      box.top + box.height / 2,
    );
    await expect(option.contains(topmost)).toBe(true);
    // It stays inside the dialog's aria-modal subtree for assistive tech.
    await expect(dialog).toContainElement(screen.getByRole("listbox"));
  },
};

export const SelectOption: Story = {
  render: () => (
    <div className="w-64">
      <Select>
        <SelectTrigger placeholder="Choose an option" />
        <SelectContent>
          <SelectItem value="a">Option A</SelectItem>
          <SelectItem value="b">Option B</SelectItem>
          <SelectItem value="c">Option C</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox");

    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");

    // The listbox renders in a portal on document.body, outside the canvas.
    await screen.findByRole("listbox");

    // Click an option; listbox closes after selection
    await userEvent.click(screen.getByRole("option", { name: "Option B" }));
    await waitFor(async () => {
      await expect(trigger).toHaveAttribute("aria-expanded", "false");
    });
  },
};
