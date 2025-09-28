// src/components/TickerCard.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import TickerCard from "./TickerCard";

const meta: Meta<typeof TickerCard> = {
  title: "Basics/TickerCard",
  component: TickerCard,
};
export default meta;

type Story = StoryObj<typeof TickerCard>;

export const Basic: Story = {
  args: { symbol: "AAPL", price: 189.97, change: 1.25 },
};

export const Negative: Story = {
  args: { symbol: "TSLA", price: 256.3, change: -2.84 },
};
