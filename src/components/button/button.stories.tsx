import type { Meta, StoryObj } from "@storybook/react-vite";
import Button from ".";

const meta = {
  title: "Components/Button",
  component: Button,
  parameters: { layout: "centered" },
  args: {
    children: "Button",
    intent: "primary",
    variant: "solid",
    size: "md",
    loading: false,
  },
  argTypes: {
    intent: {
      control: "select",
      options: ["primary", "success", "warning", "danger"],
    },
    variant: { control: "select", options: ["solid", "outline", "ghost"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Outline: Story = { args: { variant: "outline" } };
export const Ghost: Story = { args: { variant: "ghost" } };
export const Loading: Story = { args: { loading: true } };
export const Sizes: Story = {
  render: (args) => (
    <div className="flex gap-3">
      <Button {...args} size="sm">
        Small
      </Button>
      <Button {...args} size="md">
        Medium
      </Button>
      <Button {...args} size="lg">
        Large
      </Button>
    </div>
  ),
};
