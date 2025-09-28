import type { Meta, StoryObj } from "@storybook/react";
import HelloStock from "./HelloStock";

const meta: Meta<typeof HelloStock> = {
  title: "Basics/HelloStock",
  component: HelloStock,
  args: { name: "Storybook" },
};
export default meta;

type Story = StoryObj<typeof HelloStock>;
export const Basic: Story = {};
export const WithYourName: Story = { args: { name: "Yihan" } };
