import type { DrawBrushes } from "@lichess-org/chessground/draw";

export const DRAWING_COLOR_KEYS = ["green", "red", "blue", "yellow"] as const;

export type DrawingColorKey = (typeof DRAWING_COLOR_KEYS)[number];

export interface DrawingColorSettings {
    arrows: Record<DrawingColorKey, string>;
    highlights: Record<DrawingColorKey, string>;
    opacity: number;
}

export const DRAWING_COLOR_OPTIONS = [
    { brush: "green", label: "Settings.DrawingColors.Default" },
    { brush: "red", label: "Settings.DrawingColors.Ctrl" },
    { brush: "blue", label: "Settings.DrawingColors.Alt" },
    { brush: "yellow", label: "Settings.DrawingColors.Both" },
] as const satisfies { brush: DrawingColorKey; label: string }[];

export const DEFAULT_DRAWING_COLORS: DrawingColorSettings = {
    arrows: {
        green: "#E68F00",
        red: "#DE0000",
        blue: "#2580CF",
        yellow: "#519E02",
    },
    highlights: {
        green: "#E01D19",
        red: "#F09500",
        blue: "#2580CF",
        yellow: "#519E02",
    },
    opacity: 100,
};

export function isHexColor(value: string): boolean {
    return /^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(value);
}

export function createDrawingBrushes(settings: DrawingColorSettings): DrawBrushes {
    const opacity = Math.max(0, Math.min(100, settings.opacity)) / 100;
    const { arrows } = settings;

    return {
        green: { key: "g", color: arrows.green, opacity, lineWidth: 10 },
        red: { key: "r", color: arrows.red, opacity, lineWidth: 10 },
        blue: { key: "b", color: arrows.blue, opacity, lineWidth: 10 },
        yellow: { key: "y", color: arrows.yellow, opacity, lineWidth: 10 },
        variation: { key: "v", color: "#9b59b6", opacity: 0.8, lineWidth: 10 },
        paleBlue: { key: "pb", color: arrows.blue, opacity: opacity * 0.4, lineWidth: 15 },
        paleGreen: { key: "pg", color: arrows.green, opacity: opacity * 0.4, lineWidth: 15 },
        paleRed: { key: "pr", color: arrows.red, opacity: opacity * 0.4, lineWidth: 15 },
        "analysis-blue": { key: "ab", color: "#003088", opacity: 1, lineWidth: 10 },
        "analysis-green": { key: "ag", color: "#15781B", opacity: 1, lineWidth: 10 },
        "analysis-red": { key: "ar", color: "#882020", opacity: 1, lineWidth: 10 },
        "analysis-yellow": { key: "ay", color: "#e68f00", opacity: 1, lineWidth: 10 },
        "analysis-paleBlue": { key: "apb", color: "#003088", opacity: 0.4, lineWidth: 15 },
        "analysis-paleGreen": { key: "apg", color: "#15781B", opacity: 0.4, lineWidth: 15 },
        "analysis-paleRed": { key: "apr", color: "#882020", opacity: 0.4, lineWidth: 15 },
    };
}
