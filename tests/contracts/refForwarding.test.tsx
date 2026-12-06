/**
 * Contract test for React 19 ref-as-prop forwarding.
 *
 * Every DOM-rendering component, and every independently usable
 * sub-component, takes a `ref` prop and attaches it to the element it
 * renders. One row per component: how to render it with the ref (inside any
 * parents it needs), an optional step that makes it appear (portaled content),
 * the constructor the ref must be an instance of, and an optional selector
 * the element must match. A new component must register a row here.
 */
import type * as React from "react";
import { describe, it, expect, vi, beforeAll, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type * as FloatingUI from "@floating-ui/react";

vi.mock("@floating-ui/react", async () => {
  const actual = await vi.importActual<typeof FloatingUI>("@floating-ui/react");
  return {
    ...actual,
    autoUpdate: vi.fn(() => () => undefined),
  };
});

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@nuka/components/Accordion";
import { Alert } from "@nuka/components/Alert";
import {
  AppShell,
  AppShellHeader,
  AppShellBody,
  AppShellMain,
} from "@nuka/components/AppShell";
import { AspectRatio } from "@nuka/components/AspectRatio";
import { Avatar } from "@nuka/components/Avatar";
import { Badge } from "@nuka/components/Badge";
import { Banner } from "@nuka/components/Banner";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
} from "@nuka/components/Breadcrumb";
import { Button } from "@nuka/components/Button";
import { Callout } from "@nuka/components/Callout";
import { Card } from "@nuka/components/Card";
import { Checkbox } from "@nuka/components/Checkbox";
import { Chip } from "@nuka/components/Chip";
import { Code } from "@nuka/components/Code";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@nuka/components/Collapsible";
import {
  Combobox,
  ComboboxTrigger,
  ComboboxContent,
  ComboboxInput,
  ComboboxListbox,
  ComboboxOption,
} from "@nuka/components/Combobox";
import { Container } from "@nuka/components/Container";
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
} from "@nuka/components/ContextMenu";
import {
  DatePicker,
  DatePickerInput,
  DatePickerCalendar,
} from "@nuka/components/DatePicker";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@nuka/components/Dialog";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@nuka/components/DropdownMenu";
import { EmptyState } from "@nuka/components/EmptyState";
import { Eyebrow } from "@nuka/components/Eyebrow";
import { FileInput } from "@nuka/components/FileInput";
import { FormField } from "@nuka/components/FormField";
import { Grid } from "@nuka/components/Grid";
import { Heading } from "@nuka/components/Heading";
import { Icon } from "@nuka/components/Icon";
import { Input } from "@nuka/components/Input";
import { Kbd } from "@nuka/components/Kbd";
import { Label } from "@nuka/components/Label";
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
} from "@nuka/components/Menubar";
import {
  Nav,
  NavList,
  NavItem,
  NavLink,
  NavTrigger,
  NavSubmenu,
} from "@nuka/components/Nav";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@nuka/components/NavigationMenu";
import { NumberInput } from "@nuka/components/NumberInput";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@nuka/components/Pagination";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@nuka/components/Popover";
import { Progress } from "@nuka/components/Progress";
import { RadioGroup, Radio } from "@nuka/components/RadioGroup";
import { ScrollArea } from "@nuka/components/ScrollArea";
import { Section } from "@nuka/components/Section";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectSeparator,
} from "@nuka/components/Select";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
} from "@nuka/components/Sheet";
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
} from "@nuka/components/Sidebar";
import { Skeleton } from "@nuka/components/Skeleton";
import { SkipLink } from "@nuka/components/SkipLink";
import { Slider } from "@nuka/components/Slider";
import { Spinner } from "@nuka/components/Spinner";
import { SplitLayout } from "@nuka/components/SplitLayout";
import { Stack } from "@nuka/components/Stack";
import {
  Stepper,
  StepperItem,
  StepperIndicator,
} from "@nuka/components/Stepper";
import { Switch } from "@nuka/components/Switch";
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
} from "@nuka/components/Table";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@nuka/components/Tabs";
import { Tag } from "@nuka/components/Tag";
import { Text } from "@nuka/components/Text";
import { Textarea } from "@nuka/components/Textarea";
import { Timeline, TimelineItem } from "@nuka/components/Timeline";
import { Toast } from "@nuka/components/Toast/Toast";
import { Toaster } from "@nuka/components/Toast/Toaster";
import { toast, toastStore } from "@nuka/components/Toast/toastStore";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@nuka/components/Tooltip";
import { VisuallyHidden } from "@nuka/components/VisuallyHidden";
import { Slot } from "@nuka/utils/Slot";

type RefCallback = (el: HTMLElement | null) => void;
type User = ReturnType<typeof userEvent.setup>;

interface RefRow {
  name: string;
  render: (ref: RefCallback) => React.ReactElement;
  ctor: typeof HTMLElement;
  open?: (user: User) => Promise<void>;
  selector?: string;
}

const clickButton =
  (name: string) =>
  async (user: User): Promise<void> => {
    await user.click(screen.getByRole("button", { name }));
  };

const hover =
  (name: string) =>
  async (user: User): Promise<void> => {
    await user.hover(screen.getByRole("button", { name }));
  };

function MockSvg(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="12" r="9" />
    </svg>
  );
}

const noop = () => undefined;

const formRows: RefRow[] = [
  {
    name: "Button",
    render: (ref) => <Button ref={ref}>Button</Button>,
    ctor: HTMLButtonElement,
  },
  {
    name: "Chip",
    render: (ref) => <Chip ref={ref}>Chip</Chip>,
    ctor: HTMLButtonElement,
  },
  {
    name: "Input",
    render: (ref) => <Input ref={ref} />,
    ctor: HTMLInputElement,
  },
  {
    name: "Textarea",
    render: (ref) => <Textarea ref={ref} />,
    ctor: HTMLTextAreaElement,
  },
  {
    name: "Label",
    render: (ref) => <Label ref={ref}>Email</Label>,
    ctor: HTMLLabelElement,
  },
  {
    name: "Checkbox",
    render: (ref) => <Checkbox ref={ref} aria-label="Accept" />,
    ctor: HTMLInputElement,
  },
  {
    name: "Radio",
    render: (ref) => (
      <RadioGroup name="color" aria-label="Color">
        <Radio ref={ref} value="red">
          Red
        </Radio>
      </RadioGroup>
    ),
    ctor: HTMLInputElement,
  },
  {
    name: "Switch",
    render: (ref) => <Switch ref={ref} aria-label="Toggle" />,
    ctor: HTMLButtonElement,
  },
  {
    name: "Slider",
    render: (ref) => <Slider ref={ref} aria-label="Volume" />,
    ctor: HTMLInputElement,
    selector: 'input[type="range"]',
  },
  {
    name: "NumberInput",
    render: (ref) => <NumberInput ref={ref} aria-label="Qty" />,
    ctor: HTMLInputElement,
    selector: 'input[type="number"]',
  },
  {
    name: "FileInput",
    render: (ref) => <FileInput ref={ref} />,
    ctor: HTMLInputElement,
    selector: 'input[type="file"]',
  },
  {
    name: "FormField",
    render: (ref) => <FormField ref={ref}>children</FormField>,
    ctor: HTMLDivElement,
  },
  {
    name: "Select (root)",
    render: (ref) => (
      <Select ref={ref}>
        <SelectTrigger placeholder="Choose" />
        <SelectContent>
          <SelectItem value="a">Option A</SelectItem>
        </SelectContent>
      </Select>
    ),
    ctor: HTMLDivElement,
  },
  {
    name: "SelectTrigger",
    render: (ref) => (
      <Select>
        <SelectTrigger ref={ref} placeholder="Choose" />
        <SelectContent>
          <SelectItem value="a">Option A</SelectItem>
        </SelectContent>
      </Select>
    ),
    ctor: HTMLButtonElement,
  },
  {
    name: "SelectSeparator",
    render: (ref) => (
      <Select>
        <SelectTrigger placeholder="Choose" />
        <SelectContent>
          <SelectItem value="a">Option A</SelectItem>
          <SelectSeparator ref={ref} />
          <SelectItem value="b">Option B</SelectItem>
        </SelectContent>
      </Select>
    ),
    ctor: HTMLDivElement,
    open: async (user) => {
      await user.click(screen.getByRole("combobox"));
    },
    selector: '[role="separator"]',
  },
  {
    name: "ComboboxTrigger",
    render: (ref) => (
      <Combobox>
        <ComboboxTrigger ref={ref} placeholder="Select..." />
        <ComboboxContent>
          <ComboboxInput />
          <ComboboxListbox>
            <ComboboxOption value="a">A</ComboboxOption>
          </ComboboxListbox>
        </ComboboxContent>
      </Combobox>
    ),
    ctor: HTMLButtonElement,
  },
  {
    name: "ComboboxContent",
    render: (ref) => (
      <Combobox>
        <ComboboxTrigger placeholder="Select..." />
        <ComboboxContent ref={ref}>
          <ComboboxInput />
          <ComboboxListbox>
            <ComboboxOption value="a">A</ComboboxOption>
          </ComboboxListbox>
        </ComboboxContent>
      </Combobox>
    ),
    ctor: HTMLDivElement,
    open: clickButton("Select..."),
  },
  {
    name: "ComboboxOption",
    render: (ref) => (
      <Combobox>
        <ComboboxTrigger placeholder="Select..." />
        <ComboboxContent>
          <ComboboxInput />
          <ComboboxListbox>
            <ComboboxOption ref={ref} value="a">
              A
            </ComboboxOption>
          </ComboboxListbox>
        </ComboboxContent>
      </Combobox>
    ),
    ctor: HTMLDivElement,
    open: clickButton("Select..."),
  },
  {
    name: "DatePickerInput",
    render: (ref) => (
      <DatePicker>
        <DatePickerInput ref={ref} />
        <DatePickerCalendar />
      </DatePicker>
    ),
    ctor: HTMLDivElement,
  },
  {
    name: "DatePickerCalendar",
    render: (ref) => (
      <DatePicker>
        <DatePickerInput />
        <DatePickerCalendar ref={ref} />
      </DatePicker>
    ),
    ctor: HTMLDivElement,
    open: clickButton("Open calendar"),
  },
];

const displayRows: RefRow[] = [
  {
    name: "Alert",
    render: (ref) => <Alert ref={ref}>Ref</Alert>,
    ctor: HTMLDivElement,
  },
  {
    name: "AspectRatio",
    render: (ref) => <AspectRatio ref={ref} />,
    ctor: HTMLDivElement,
  },
  {
    name: "Avatar",
    render: (ref) => <Avatar ref={ref} />,
    ctor: HTMLSpanElement,
  },
  {
    name: "Badge",
    render: (ref) => <Badge ref={ref}>Badge</Badge>,
    ctor: HTMLSpanElement,
  },
  {
    name: "Banner",
    render: (ref) => (
      <Banner ref={ref} aria-label="Notice">
        Ref
      </Banner>
    ),
    ctor: HTMLDivElement,
  },
  {
    name: "Callout",
    render: (ref) => <Callout ref={ref}>Body</Callout>,
    ctor: HTMLQuoteElement,
  },
  {
    name: "Card",
    render: (ref) => <Card ref={ref}>Card</Card>,
    ctor: HTMLDivElement,
  },
  {
    name: "Code",
    render: (ref) => <Code ref={ref}>code</Code>,
    ctor: HTMLElement,
  },
  {
    name: "EmptyState",
    render: (ref) => <EmptyState ref={ref} heading="No items" />,
    ctor: HTMLDivElement,
  },
  {
    name: "Icon",
    render: (ref) => (
      <Icon ref={ref}>
        <MockSvg />
      </Icon>
    ),
    ctor: HTMLSpanElement,
  },
  {
    name: "Kbd",
    render: (ref) => <Kbd ref={ref}>K</Kbd>,
    ctor: HTMLElement,
    selector: "kbd",
  },
  {
    name: "Progress",
    render: (ref) => <Progress ref={ref} value={50} />,
    ctor: HTMLDivElement,
    selector: '[role="progressbar"]',
  },
  {
    name: "ScrollArea",
    render: (ref) => <ScrollArea ref={ref}>Content</ScrollArea>,
    ctor: HTMLDivElement,
  },
  {
    name: "Skeleton",
    render: (ref) => <Skeleton ref={ref} />,
    ctor: HTMLDivElement,
  },
  {
    name: "SkipLink",
    render: (ref) => <SkipLink ref={ref} />,
    ctor: HTMLAnchorElement,
  },
  {
    name: "Spinner",
    render: (ref) => <Spinner ref={ref} />,
    ctor: HTMLSpanElement,
  },
  {
    name: "Tag",
    render: (ref) => <Tag ref={ref}>Tag</Tag>,
    ctor: HTMLSpanElement,
  },
  {
    name: "Toast",
    render: (ref) => (
      <Toast
        ref={ref}
        toast={{
          id: "test-1",
          message: "Test message",
          intent: "default",
          duration: 4000,
          visible: true,
          dismissing: false,
        }}
        onDismiss={noop}
      />
    ),
    ctor: HTMLDivElement,
    selector: '[role="status"]',
  },
  {
    name: "Toaster",
    render: (ref) => {
      toast("msg");
      return <Toaster ref={ref} />;
    },
    ctor: HTMLDivElement,
    selector: '[aria-label="Notifications"]',
  },
  {
    name: "Slot",
    render: (ref) => (
      <Slot ref={ref}>
        <button type="button">Click</button>
      </Slot>
    ),
    ctor: HTMLButtonElement,
  },
];

const typographyAndLayoutRows: RefRow[] = [
  {
    name: "Heading",
    render: (ref) => <Heading ref={ref}>Heading</Heading>,
    ctor: HTMLHeadingElement,
  },
  {
    name: "Heading (as h4)",
    render: (ref) => (
      <Heading ref={ref} as="h4">
        H4
      </Heading>
    ),
    ctor: HTMLHeadingElement,
    selector: "h4",
  },
  {
    name: "Text",
    render: (ref) => <Text ref={ref}>Text</Text>,
    ctor: HTMLElement,
  },
  {
    name: "Text (as span)",
    render: (ref) => (
      <Text ref={ref} as="span">
        Span
      </Text>
    ),
    ctor: HTMLSpanElement,
  },
  {
    name: "Eyebrow",
    render: (ref) => <Eyebrow ref={ref}>Text</Eyebrow>,
    ctor: HTMLParagraphElement,
  },
  {
    name: "Eyebrow (as span)",
    render: (ref) => (
      <Eyebrow ref={ref} as="span">
        Span
      </Eyebrow>
    ),
    ctor: HTMLSpanElement,
  },
  {
    name: "VisuallyHidden",
    render: (ref) => <VisuallyHidden ref={ref}>Text</VisuallyHidden>,
    ctor: HTMLSpanElement,
  },
  {
    name: "VisuallyHidden (as div)",
    render: (ref) => (
      <VisuallyHidden ref={ref} as="div">
        Text
      </VisuallyHidden>
    ),
    ctor: HTMLDivElement,
  },
  {
    name: "Section",
    render: (ref) => <Section ref={ref}>Content</Section>,
    ctor: HTMLElement,
    selector: "section",
  },
  {
    name: "Section (as div)",
    render: (ref) => (
      <Section ref={ref} as="div">
        Content
      </Section>
    ),
    ctor: HTMLDivElement,
  },
  {
    name: "Container",
    render: (ref) => <Container ref={ref}>Content</Container>,
    ctor: HTMLDivElement,
  },
  {
    name: "Container (as main)",
    render: (ref) => (
      <Container as="main" ref={ref}>
        Content
      </Container>
    ),
    ctor: HTMLElement,
    selector: "main",
  },
  {
    name: "Stack",
    render: (ref) => <Stack ref={ref}>Content</Stack>,
    ctor: HTMLDivElement,
  },
  {
    name: "Stack (as section)",
    render: (ref) => (
      <Stack as="section" ref={ref}>
        Content
      </Stack>
    ),
    ctor: HTMLElement,
    selector: "section",
  },
  {
    name: "Grid",
    render: (ref) => <Grid ref={ref}>Content</Grid>,
    ctor: HTMLDivElement,
  },
  {
    name: "Grid (as ul)",
    render: (ref) => (
      <Grid as="ul" ref={ref}>
        <li>one</li>
      </Grid>
    ),
    ctor: HTMLElement,
    selector: "ul",
  },
  {
    name: "SplitLayout",
    render: (ref) => (
      <SplitLayout ref={ref}>
        <div>Main</div>
        <div>Side</div>
      </SplitLayout>
    ),
    ctor: HTMLDivElement,
  },
  {
    name: "AppShell",
    render: (ref) => <AppShell ref={ref}>content</AppShell>,
    ctor: HTMLDivElement,
  },
  {
    name: "AppShellHeader",
    render: (ref) => <AppShellHeader ref={ref}>header</AppShellHeader>,
    ctor: HTMLElement,
  },
  {
    name: "AppShellBody",
    render: (ref) => <AppShellBody ref={ref}>body</AppShellBody>,
    ctor: HTMLDivElement,
  },
  {
    name: "AppShellMain",
    render: (ref) => <AppShellMain ref={ref}>main</AppShellMain>,
    ctor: HTMLElement,
  },
  {
    name: "SidebarProvider",
    render: (ref) => (
      <SidebarProvider ref={ref}>
        <Sidebar>
          <SidebarContent />
        </Sidebar>
      </SidebarProvider>
    ),
    ctor: HTMLDivElement,
  },
  {
    name: "Sidebar",
    render: (ref) => (
      <SidebarProvider>
        <Sidebar ref={ref}>
          <SidebarContent />
        </Sidebar>
      </SidebarProvider>
    ),
    ctor: HTMLElement,
  },
];

const disclosureRows: RefRow[] = [
  {
    name: "Accordion",
    render: (ref) => (
      <Accordion ref={ref} type="single">
        <AccordionItem value="item-1">
          <AccordionTrigger>Section 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
    ctor: HTMLDivElement,
  },
  {
    name: "AccordionItem",
    render: (ref) => (
      <Accordion type="single">
        <AccordionItem ref={ref} value="item-1">
          <AccordionTrigger>Section 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
    ctor: HTMLDivElement,
  },
  {
    name: "AccordionTrigger",
    render: (ref) => (
      <Accordion type="single">
        <AccordionItem value="item-1">
          <AccordionTrigger ref={ref}>Section 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
    ctor: HTMLButtonElement,
  },
  {
    name: "AccordionContent",
    render: (ref) => (
      <Accordion type="single">
        <AccordionItem value="item-1">
          <AccordionTrigger>Section 1</AccordionTrigger>
          <AccordionContent ref={ref}>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
    ctor: HTMLDivElement,
  },
  {
    name: "Collapsible",
    render: (ref) => (
      <Collapsible ref={ref}>
        <CollapsibleTrigger>Toggle</CollapsibleTrigger>
        <CollapsibleContent>Content</CollapsibleContent>
      </Collapsible>
    ),
    ctor: HTMLDivElement,
  },
  {
    name: "CollapsibleTrigger",
    render: (ref) => (
      <Collapsible>
        <CollapsibleTrigger ref={ref}>Toggle</CollapsibleTrigger>
        <CollapsibleContent>Content</CollapsibleContent>
      </Collapsible>
    ),
    ctor: HTMLButtonElement,
  },
  {
    name: "CollapsibleContent",
    render: (ref) => (
      <Collapsible>
        <CollapsibleTrigger>Toggle</CollapsibleTrigger>
        <CollapsibleContent ref={ref}>Content</CollapsibleContent>
      </Collapsible>
    ),
    ctor: HTMLDivElement,
  },
  {
    name: "Tabs",
    render: (ref) => (
      <Tabs ref={ref} defaultValue="tab-1">
        <TabsList>
          <TabsTrigger value="tab-1">Tab 1</TabsTrigger>
        </TabsList>
        <TabsContent value="tab-1">Panel 1</TabsContent>
      </Tabs>
    ),
    ctor: HTMLDivElement,
  },
  {
    name: "TabsList",
    render: (ref) => (
      <Tabs defaultValue="tab-1">
        <TabsList ref={ref}>
          <TabsTrigger value="tab-1">Tab 1</TabsTrigger>
        </TabsList>
        <TabsContent value="tab-1">Panel 1</TabsContent>
      </Tabs>
    ),
    ctor: HTMLDivElement,
  },
  {
    name: "TabsTrigger",
    render: (ref) => (
      <Tabs defaultValue="tab-1">
        <TabsList>
          <TabsTrigger ref={ref} value="tab-1">
            Tab 1
          </TabsTrigger>
        </TabsList>
        <TabsContent value="tab-1">Panel 1</TabsContent>
      </Tabs>
    ),
    ctor: HTMLButtonElement,
  },
  {
    name: "TabsContent",
    render: (ref) => (
      <Tabs defaultValue="tab-1">
        <TabsList>
          <TabsTrigger value="tab-1">Tab 1</TabsTrigger>
        </TabsList>
        <TabsContent ref={ref} value="tab-1">
          Panel 1
        </TabsContent>
      </Tabs>
    ),
    ctor: HTMLDivElement,
  },
  {
    name: "Stepper",
    render: (ref) => (
      <Stepper ref={ref} currentStep={0}>
        <StepperItem step={0}>
          <StepperIndicator />
        </StepperItem>
      </Stepper>
    ),
    ctor: HTMLElement,
  },
  {
    name: "StepperItem",
    render: (ref) => (
      <Stepper currentStep={0}>
        <StepperItem ref={ref} step={0}>
          <StepperIndicator />
        </StepperItem>
      </Stepper>
    ),
    ctor: HTMLLIElement,
  },
  {
    name: "Timeline",
    render: (ref) => (
      <Timeline ref={ref} aria-label="Events">
        <TimelineItem title="First" />
      </Timeline>
    ),
    ctor: HTMLOListElement,
  },
  {
    name: "TimelineItem",
    render: (ref) => (
      <Timeline aria-label="Events">
        <TimelineItem ref={ref} title="Deployed" />
      </Timeline>
    ),
    ctor: HTMLLIElement,
  },
];

const overlayRows: RefRow[] = [
  {
    name: "DialogTrigger",
    render: (ref) => (
      <Dialog>
        <DialogTrigger ref={ref}>Open</DialogTrigger>
        <DialogContent>
          <DialogTitle>Title</DialogTitle>
        </DialogContent>
      </Dialog>
    ),
    ctor: HTMLButtonElement,
  },
  {
    name: "DialogContent",
    render: (ref) => (
      <Dialog>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent ref={ref}>
          <DialogTitle>Title</DialogTitle>
        </DialogContent>
      </Dialog>
    ),
    ctor: HTMLDivElement,
    open: clickButton("Open"),
  },
  {
    name: "DialogTitle",
    render: (ref) => (
      <Dialog>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent>
          <DialogTitle ref={ref}>Title</DialogTitle>
        </DialogContent>
      </Dialog>
    ),
    ctor: HTMLHeadingElement,
    open: clickButton("Open"),
  },
  {
    name: "DialogDescription",
    render: (ref) => (
      <Dialog>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent>
          <DialogTitle>Title</DialogTitle>
          <DialogDescription ref={ref}>Desc</DialogDescription>
        </DialogContent>
      </Dialog>
    ),
    ctor: HTMLParagraphElement,
    open: clickButton("Open"),
  },
  {
    name: "SheetTrigger",
    render: (ref) => (
      <Sheet>
        <SheetTrigger ref={ref}>Open</SheetTrigger>
        <SheetContent>
          <SheetTitle>Title</SheetTitle>
        </SheetContent>
      </Sheet>
    ),
    ctor: HTMLButtonElement,
  },
  {
    name: "SheetContent",
    render: (ref) => (
      <Sheet>
        <SheetTrigger>Open</SheetTrigger>
        <SheetContent ref={ref}>
          <SheetTitle>Title</SheetTitle>
        </SheetContent>
      </Sheet>
    ),
    ctor: HTMLDivElement,
    open: clickButton("Open"),
  },
  {
    name: "SheetTitle",
    render: (ref) => (
      <Sheet>
        <SheetTrigger>Open</SheetTrigger>
        <SheetContent>
          <SheetTitle ref={ref}>Title</SheetTitle>
        </SheetContent>
      </Sheet>
    ),
    ctor: HTMLHeadingElement,
    open: clickButton("Open"),
  },
  {
    name: "PopoverTrigger",
    render: (ref) => (
      <Popover>
        <PopoverTrigger ref={ref}>Open</PopoverTrigger>
        <PopoverContent aria-label="Details">Panel content</PopoverContent>
      </Popover>
    ),
    ctor: HTMLButtonElement,
  },
  {
    name: "PopoverContent",
    render: (ref) => (
      <Popover>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent ref={ref} aria-label="Details">
          Panel content
        </PopoverContent>
      </Popover>
    ),
    ctor: HTMLDivElement,
    open: clickButton("Open"),
  },
  {
    name: "TooltipTrigger",
    render: (ref) => (
      <Tooltip>
        <TooltipTrigger ref={ref}>Hover me</TooltipTrigger>
        <TooltipContent>Tooltip text</TooltipContent>
      </Tooltip>
    ),
    ctor: HTMLButtonElement,
  },
  {
    name: "TooltipContent",
    render: (ref) => (
      <Tooltip delay={0}>
        <TooltipTrigger>Hover me</TooltipTrigger>
        <TooltipContent ref={ref}>Tooltip text</TooltipContent>
      </Tooltip>
    ),
    ctor: HTMLDivElement,
    open: hover("Hover me"),
  },
  {
    name: "DropdownMenuTrigger",
    render: (ref) => (
      <DropdownMenu>
        <DropdownMenuTrigger ref={ref}>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Edit</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
    ctor: HTMLButtonElement,
  },
  {
    name: "ContextMenuTrigger",
    render: (ref) => (
      <ContextMenu>
        <ContextMenuTrigger ref={ref}>Right-click here</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>Copy</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    ),
    ctor: HTMLDivElement,
  },
  {
    name: "Menubar",
    render: (ref) => (
      <Menubar ref={ref}>
        <MenubarMenu value="file">
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>New</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    ),
    ctor: HTMLDivElement,
  },
  {
    name: "MenubarTrigger",
    render: (ref) => (
      <Menubar>
        <MenubarMenu value="file">
          <MenubarTrigger ref={ref}>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>New</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    ),
    ctor: HTMLButtonElement,
  },
];

const navigationRows: RefRow[] = [
  {
    name: "Breadcrumb",
    render: (ref) => (
      <Breadcrumb ref={ref}>
        <BreadcrumbList />
      </Breadcrumb>
    ),
    ctor: HTMLElement,
  },
  {
    name: "BreadcrumbList",
    render: (ref) => (
      <Breadcrumb>
        <BreadcrumbList ref={ref} />
      </Breadcrumb>
    ),
    ctor: HTMLOListElement,
  },
  {
    name: "BreadcrumbLink",
    render: (ref) => (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink ref={ref} href="/">
              Home
            </BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    ),
    ctor: HTMLAnchorElement,
  },
  {
    name: "BreadcrumbPage",
    render: (ref) => (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbPage ref={ref}>Current</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    ),
    ctor: HTMLSpanElement,
  },
  {
    name: "Pagination",
    render: (ref) => (
      <Pagination ref={ref}>
        <PaginationContent />
      </Pagination>
    ),
    ctor: HTMLElement,
  },
  {
    name: "PaginationContent",
    render: (ref) => (
      <Pagination>
        <PaginationContent ref={ref} />
      </Pagination>
    ),
    ctor: HTMLUListElement,
  },
  {
    name: "PaginationLink",
    render: (ref) => (
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationLink ref={ref} href="/test">
              1
            </PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    ),
    ctor: HTMLAnchorElement,
  },
  {
    name: "Nav",
    render: (ref) => (
      <Nav ref={ref}>
        <NavList />
      </Nav>
    ),
    ctor: HTMLElement,
    selector: "nav",
  },
  {
    name: "NavList",
    render: (ref) => (
      <Nav>
        <NavList ref={ref} />
      </Nav>
    ),
    ctor: HTMLUListElement,
  },
  {
    name: "NavItem",
    render: (ref) => (
      <Nav>
        <NavList>
          <NavItem ref={ref}>Content</NavItem>
        </NavList>
      </Nav>
    ),
    ctor: HTMLLIElement,
  },
  {
    name: "NavLink",
    render: (ref) => (
      <Nav>
        <NavList>
          <NavItem>
            <NavLink ref={ref} href="/test">
              Link
            </NavLink>
          </NavItem>
        </NavList>
      </Nav>
    ),
    ctor: HTMLAnchorElement,
  },
  {
    name: "NavTrigger",
    render: (ref) => (
      <Nav>
        <NavList>
          <NavItem>
            <NavTrigger ref={ref}>Trigger</NavTrigger>
          </NavItem>
        </NavList>
      </Nav>
    ),
    ctor: HTMLButtonElement,
  },
  {
    name: "NavSubmenu",
    render: (ref) => (
      <Nav>
        <NavList>
          <NavItem>
            <NavSubmenu ref={ref}>
              <NavItem>
                <NavLink href="/a">A</NavLink>
              </NavItem>
            </NavSubmenu>
          </NavItem>
        </NavList>
      </Nav>
    ),
    ctor: HTMLUListElement,
  },
  {
    name: "NavigationMenu",
    render: (ref) => (
      <NavigationMenu ref={ref}>
        <NavigationMenuList />
      </NavigationMenu>
    ),
    ctor: HTMLElement,
  },
  {
    name: "NavigationMenuTrigger",
    render: (ref) => (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem value="test">
            <NavigationMenuTrigger ref={ref}>Test</NavigationMenuTrigger>
            <NavigationMenuContent>Content</NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    ),
    ctor: HTMLButtonElement,
  },
  {
    name: "NavigationMenuLink",
    render: (ref) => (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem value="link">
            <NavigationMenuLink ref={ref} href="/test">
              Link
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    ),
    ctor: HTMLAnchorElement,
  },
];

const tableRows: RefRow[] = [
  {
    name: "Table (wrapper div)",
    render: (ref) => (
      <Table ref={ref} caption="Test">
        <TableBody>
          <TableRow>
            <TableCell>A</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    ),
    ctor: HTMLDivElement,
  },
  {
    name: "TableHeader",
    render: (ref) => (
      <table>
        <TableHeader ref={ref}>
          <tr>
            <th>H</th>
          </tr>
        </TableHeader>
      </table>
    ),
    ctor: HTMLTableSectionElement,
  },
  {
    name: "TableBody",
    render: (ref) => (
      <table>
        <TableBody ref={ref}>
          <tr>
            <td>A</td>
          </tr>
        </TableBody>
      </table>
    ),
    ctor: HTMLTableSectionElement,
  },
  {
    name: "TableFooter",
    render: (ref) => (
      <table>
        <TableFooter ref={ref}>
          <tr>
            <td>F</td>
          </tr>
        </TableFooter>
      </table>
    ),
    ctor: HTMLTableSectionElement,
  },
  {
    name: "TableRow",
    render: (ref) => (
      <table>
        <tbody>
          <TableRow ref={ref}>
            <td>A</td>
          </TableRow>
        </tbody>
      </table>
    ),
    ctor: HTMLTableRowElement,
  },
  {
    name: "TableHead",
    render: (ref) => (
      <table>
        <thead>
          <tr>
            <TableHead ref={ref}>H</TableHead>
          </tr>
        </thead>
      </table>
    ),
    ctor: HTMLTableCellElement,
  },
  {
    name: "TableCell",
    render: (ref) => (
      <table>
        <tbody>
          <tr>
            <TableCell ref={ref}>A</TableCell>
          </tr>
        </tbody>
      </table>
    ),
    ctor: HTMLTableCellElement,
  },
];

const rows: RefRow[] = [
  ...formRows,
  ...displayRows,
  ...typographyAndLayoutRows,
  ...disclosureRows,
  ...overlayRows,
  ...navigationRows,
  ...tableRows,
];

beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn();
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
});

beforeEach(() => {
  toastStore.__reset();
});

describe("ref forwarding contract", () => {
  it.each(rows)("$name attaches the ref to its element", async (row) => {
    let el: HTMLElement | null = null;
    render(
      row.render((node) => {
        el = node;
      }),
    );
    if (row.open) await row.open(userEvent.setup());

    expect(el).toBeInstanceOf(row.ctor);
    if (row.selector) {
      expect((el as HTMLElement | null)?.matches(row.selector)).toBe(true);
    }
  });
});
