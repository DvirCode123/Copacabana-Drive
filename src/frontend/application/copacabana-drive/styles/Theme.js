export const COLORS = {
    primary: "#00B7B5",
    secondary: "#008A87",
    border: "#D9D9D9",
    background: "#E7FAFB",
    cardBg: "#C2F4F6",
    accent: "#FFFFFF",
    divider: "#D9D9D9",
    input: "#F2F2F7",
    inputSignUp: "#FFFFFF",
    title: "#008A87",
}

const common = {
    primary: "#00B7B5",
    secondary: "#008A87",
}

const light = {
    ...common,
    border: "#D9D9D9",
    background: "#E7FAFB",
    cardBg: "#C2F4F6",
    accent: "#FFFFFF",
    divider: "#D9D9D9",
    input: "#F2F2F7",
    inputSignUp: "#FFFFFF",
    title: "#008A87",
}

const dark = {
    ...common,
    border: "#3E4654",
    background: "#00272A",
    cardBg: "#292E37",
    accent: "#2E343E",
    divider: "#333333",
    input: "#1a1d21",
    inputSignUp: "#FFFFFF",
    title: "#D9D9D9",
}

export const THEME = {
    light,
    dark
};

export const SPACING = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
}

export const FONT_SIZES = {
    bold: '900',
    semiBold: '800',
    lightBold: '600',
    lineHeight: 20,
    standard: 16,
    small: 12,
    large: 20,
    xxLarge: 32,
    inputHeight: 45,
}