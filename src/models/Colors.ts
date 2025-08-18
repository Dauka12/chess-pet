export const Colors = {
    BLACK: "black",
    WHITE: "white",
} as const;

export type Colors = (typeof Colors)[keyof typeof Colors];
