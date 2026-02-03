export interface Theme {
    colors: {
        primary: string;
        secondary: string;
        success: string;
        warning: string;
        danger: string;
        text: string;
        background: string;
        border: string;
    };
    spacing: {
        xs: string;
        sm: string;
        md: string;
        lg: string;
        xl: string;
    };
    borderRadius: {
        sm: string;
        md: string;
        lg: string;
    };
    typography: {
        fontFamily: string;
        fontSize: {
            sm: string;
            md: string;
            lg: string;
        };
    };
    breakpoints: {
        mobile: string;
        tablet: string;
        desktop: string;
    };
}
//# sourceMappingURL=types.d.ts.map