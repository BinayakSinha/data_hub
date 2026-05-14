import { Button } from '@mui/material';
import type { ButtonProps } from '@mui/material';

// We extend MUI's native ButtonProps so we inherit all their awesome features 
// (like 'onClick', 'disabled', etc.) while enforcing our own defaults.
export interface AppButtonProps extends ButtonProps {
  label: string;
}

export const AppButton = ({ label, variant = "contained", color = "primary", sx, ...props }: AppButtonProps) => {
  return (
    <Button 
      variant={variant} 
      color={color} 
      {...props}
      sx={{ 
        borderRadius: 2, 
        textTransform: 'none', 
        fontWeight: 600,
        boxShadow: variant === 'contained' ? 2 : 0,
        ...sx // Allows us to pass custom margins/padding if needed
      }}
    >
      {label}
    </Button>
  );
};