// eslint-disable-next-line storybook/no-renderer-packages
import type { Meta, StoryObj } from '@storybook/react';
import { DatasetCard } from './DatasetCard';
import { BrowserRouter } from 'react-router-dom';

// Because the card uses a <Link>, we must wrap it in a mock Router for Storybook
const meta: Meta<typeof DatasetCard> = {
  title: 'Molecules/DatasetCard',
  component: DatasetCard,
  decorators: [
    (Story) => (
      <BrowserRouter>
        <Story />
      </BrowserRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DatasetCard>;

export const Default: Story = {
  args: {
    dataset: {
      id: "123-abc",
      name: "Q1 Financial Transactions",
      status: "Processing",
      rows: 154200,
      lastUpdated: "2026-05-12"
    }
  }
};