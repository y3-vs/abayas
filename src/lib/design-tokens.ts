export const designTokens = {
    colors: {
        primary: "#1E40AF",
        background: "#F8FAFC",
        sidebar: "#FFFFFF",
        card: "#FFFFFF",
        border: "#E2E8F0",
        text: {
            primary: "#0F172A",
            secondary: "#64748B",
        },
        status: {
            success: "#10B981", // Emerald-500
            pending: "#F59E0B", // Amber-500
            error: "#EF4444",   // Red-500
        }
    },
    typography: {
        fontFamily: "Manrope",
        sizes: {
            xs: "0.75rem",  // 12px
            sm: "0.875rem", // 14px
            base: "1rem",   // 16px
            lg: "1.125rem", // 18px
            xl: "1.5rem",   // 24px
            "2xl": "2rem",  // 32px
        }
    },
    spacing: {
        xs: "0.25rem", // 4px
        sm: "0.5rem",  // 8px
        md: "1rem",    // 16px
        lg: "1.5rem",  // 24px
        xl: "2rem",    // 32px
    },
    radius: {
        sm: "0.125rem",
        md: "0.375rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
    }
} as const;
