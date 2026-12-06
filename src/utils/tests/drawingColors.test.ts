import { expect, test } from "vitest";
import { createDrawingBrushes, DEFAULT_DRAWING_COLORS, isHexColor } from "../drawingColors";

test("uses Chess.com-style colors in the requested order", () => {
    expect(DEFAULT_DRAWING_COLORS.arrows).toEqual({
        green: "#E68F00",
        red: "#DE0000",
        blue: "#2580CF",
        yellow: "#519E02",
    });
    expect(DEFAULT_DRAWING_COLORS.highlights).toEqual({
        green: "#E01D19",
        red: "#F09500",
        blue: "#2580CF",
        yellow: "#519E02",
    });
});

test("applies custom arrow colors and global opacity without recoloring analysis arrows", () => {
    const brushes = createDrawingBrushes({
        ...DEFAULT_DRAWING_COLORS,
        arrows: {
            ...DEFAULT_DRAWING_COLORS.arrows,
            green: "#AABBCC",
        },
        opacity: 50,
    });

    expect(brushes.green).toMatchObject({ color: "#AABBCC", opacity: 0.5 });
    expect(brushes.paleGreen).toMatchObject({ color: "#AABBCC", opacity: 0.2 });
    expect(brushes["analysis-green"]).toMatchObject({ color: "#15781B", opacity: 1 });
});

test("accepts only three- or six-digit hex colors", () => {
    expect(isHexColor("#abc")).toBe(true);
    expect(isHexColor("#AABBCC")).toBe(true);
    expect(isHexColor("AABBCC")).toBe(false);
    expect(isHexColor("#12GG45")).toBe(false);
});
