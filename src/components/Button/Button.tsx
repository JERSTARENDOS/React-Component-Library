import React from 'react';
import { useTheme } from '../../theme/ThemeProvider';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  children,
  style,
  ...props
}) => {
  const theme = useTheme();

  const sizeStyles = {
    sm: { padding: `${theme.spacing.xs} ${theme.spacing.sm}`, fontSize: theme.typography.fontSize.sm },
    md: { padding: `${theme.spacing.sm} ${theme.spacing.md}`, fontSize: theme.typography.fontSize.md },
    lg: { padding: `${theme.spacing.md} ${theme.spacing.lg}`, fontSize: theme.typography.fontSize.lg },
  };

  const buttonStyle: React.CSSProperties = {
    backgroundColor: theme.colors[variant],
    color: '#fff',
    border: 'none',
    borderRadius: theme.borderRadius.md,
    cursor: 'pointer',
    fontFamily: theme.typography.fontFamily,
    width: fullWidth ? '100%' : 'auto',
    transition: 'opacity 0.2s',
    ...sizeStyles[size],
    ...style,
  };

  return (
    <button
      style={buttonStyle}
      onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.8')}
      onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
      {...props}
    >
      {children}
    </button>
  );
};