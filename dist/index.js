'use strict';

var jsxRuntime = require('react/jsx-runtime');
var react = require('react');

const defaultTheme = {
    colors: {
        primary: '#007bff',
        secondary: '#6c757d',
        success: '#28a745',
        warning: '#ffc107',
        danger: '#dc3545',
        text: '#212529',
        background: '#ffffff',
        border: '#dee2e6',
    },
    spacing: {
        xs: '0.25rem',
        sm: '0.5rem',
        md: '1rem',
        lg: '1.5rem',
        xl: '2rem',
    },
    borderRadius: {
        sm: '0.25rem',
        md: '0.5rem',
        lg: '1rem',
    },
    typography: {
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: {
            sm: '0.875rem',
            md: '1rem',
            lg: '1.25rem',
        },
    },
    breakpoints: {
        mobile: '576px',
        tablet: '768px',
        desktop: '992px',
    },
};

const ThemeContext = react.createContext(defaultTheme);
const useTheme = () => react.useContext(ThemeContext);
const ThemeProvider = ({ theme = defaultTheme, children }) => {
    return (jsxRuntime.jsx(ThemeContext.Provider, { value: theme, children: children }));
};

const Button = ({ variant = 'primary', size = 'md', fullWidth = false, children, style, ...props }) => {
    const theme = useTheme();
    const sizeStyles = {
        sm: { padding: `${theme.spacing.xs} ${theme.spacing.sm}`, fontSize: theme.typography.fontSize.sm },
        md: { padding: `${theme.spacing.sm} ${theme.spacing.md}`, fontSize: theme.typography.fontSize.md },
        lg: { padding: `${theme.spacing.md} ${theme.spacing.lg}`, fontSize: theme.typography.fontSize.lg },
    };
    const buttonStyle = {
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
    return (jsxRuntime.jsx("button", { style: buttonStyle, onMouseEnter: (e) => (e.currentTarget.style.opacity = '0.8'), onMouseLeave: (e) => (e.currentTarget.style.opacity = '1'), ...props, children: children }));
};

exports.Button = Button;
exports.ThemeProvider = ThemeProvider;
exports.defaultTheme = defaultTheme;
exports.useTheme = useTheme;
//# sourceMappingURL=index.js.map
