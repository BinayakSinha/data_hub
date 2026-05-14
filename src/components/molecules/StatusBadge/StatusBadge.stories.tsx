// eslint-disable-next-line storybook/no-renderer-packages
import type { Meta, StoryObj } from '@storybook/react';
import { StatusBadge } from './StatusBadge';

const meta: Meta<typeof StatusBadge> = {
  title: 'Atoms/StatusBadge',
  component: StatusBadge,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof StatusBadge>;

// Here we define the different visual states for Storybook
export const Raw: Story = { args: { status: 'Raw' } };
export const Processing: Story = { args: { status: 'Processing' } };
export const Cleaned: Story = { args: { status: 'Cleaned' } };
export const Archived: Story = { args: { status: 'Archived' } };