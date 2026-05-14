// eslint-disable-next-line storybook/no-renderer-packages
import type { Meta, StoryObj } from '@storybook/react';
import { AppButton } from './AppButton';

const meta: Meta<typeof AppButton> = {
  title: 'Atoms/AppButton',
  component: AppButton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof AppButton>;

export const Primary: Story = { args: { label: 'Save Changes', color: 'primary' } };
export const Secondary: Story = { args: { label: 'Cancel', variant: 'outlined', color: 'inherit' } };
export const Danger: Story = { args: { label: 'Delete Data', color: 'error' } };