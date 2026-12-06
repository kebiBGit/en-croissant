import { ColorInput, Group, SimpleGrid, Slider, Stack, Text } from "@mantine/core";
import { useAtom } from "jotai";
import { Fragment, useState } from "react";
import { useTranslation } from "react-i18next";
import { drawingColorsAtom } from "@/state/atoms";
import { DRAWING_COLOR_OPTIONS, isHexColor, type DrawingColorKey } from "@/utils/drawingColors";

function HexColorInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState(value);

  return (
    <ColorInput
      aria-label={label}
      size="xs"
      format="hex"
      value={draft}
      error={draft && !isHexColor(draft) ? t("Settings.DrawingColors.HexError") : undefined}
      onChange={(color) => {
        setDraft(color);
        if (isHexColor(color)) onChange(color.toUpperCase());
      }}
      onBlur={() => {
        if (!isHexColor(draft)) setDraft(value);
      }}
    />
  );
}

export default function DrawingColorsSettings() {
  const { t } = useTranslation();
  const [colors, setColors] = useAtom(drawingColorsAtom);

  const updateColor = (palette: "arrows" | "highlights", brush: DrawingColorKey, color: string) => {
    setColors((current) => ({
      ...current,
      [palette]: {
        ...current[palette],
        [brush]: color,
      },
    }));
  };

  return (
    <Stack gap="xs" w="22rem">
      <SimpleGrid cols={3} spacing="xs" verticalSpacing={4}>
        <div />
        <Text size="xs" fw={500}>
          {t("Settings.DrawingColors.Arrows")}
        </Text>
        <Text size="xs" fw={500}>
          {t("Settings.DrawingColors.Highlights")}
        </Text>
        {DRAWING_COLOR_OPTIONS.map(({ brush, label }) => (
          <Fragment key={brush}>
            <Text size="xs" c="dimmed" pt={6}>
              {t(label)}
            </Text>
            <HexColorInput
              label={`${t(label)} ${t("Settings.DrawingColors.Arrows")}`}
              value={colors.arrows[brush]}
              onChange={(color) => updateColor("arrows", brush, color)}
            />
            <HexColorInput
              label={`${t(label)} ${t("Settings.DrawingColors.Highlights")}`}
              value={colors.highlights[brush]}
              onChange={(color) => updateColor("highlights", brush, color)}
            />
          </Fragment>
        ))}
      </SimpleGrid>
      <Group gap="xs">
        <Text size="xs">{t("Settings.DrawingColors.Opacity")}</Text>
        <Slider
          aria-label={t("Settings.DrawingColors.Opacity")}
          min={0}
          max={100}
          value={colors.opacity}
          onChange={(opacity) => setColors((current) => ({ ...current, opacity }))}
          flex={1}
        />
        <Text size="xs" w="2.5rem" ta="right">
          {colors.opacity}%
        </Text>
      </Group>
    </Stack>
  );
}
