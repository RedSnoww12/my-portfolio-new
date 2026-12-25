type Color = [number, number, number];

const read = (hex: string): Color => {
  const value = parseInt(hex.trim().slice(1), 16);
  return [value >> 16, (value >> 8) & 255, value & 255];
};

const mix = (from: Color, to: Color, share: number) =>
  from.map((channel, index) => channel + (to[index] - channel) * share) as Color;

const css = (color: Color) => `rgb(${color.map(Math.round).join(" ")})`;

const WHITE: Color = [255, 255, 255];
const BLACK: Color = [0, 0, 0];

/** The flat colours of a body lit from above. */
export interface Tones {
  top: string;
  side: string;
  end: string;
}

export type Palette = ReturnType<typeof readPalette>;

/** The colours of the scene, taken from the tokens of the current theme. */
export function readPalette(element: Element) {
  const style = getComputedStyle(element);
  const token = (name: string) => read(style.getPropertyValue(name));

  const background = token("--background");
  const card = token("--card");
  const border = token("--card-border");
  const accent = token("--accent");
  const marking = token("--marking");
  const ink = token("--marking-ink");
  const alert = token("--alert");

  const tones = (color: Color): Tones => ({
    top: css(mix(color, WHITE, 0.14)),
    side: css(mix(color, BLACK, 0.18)),
    end: css(color),
  });

  return {
    /** From the page's own colour, seen from the sky, to a lighter one at the wheel. */
    groundAt: (flight: number) => css(mix(background, card, flight)),
    sky: css(background),
    text: css(token("--foreground")),
    road: css(accent),
    shade: `rgb(${ink.join(" ")} / 0.24)`,
    reserved: css(mix(accent, background, 0.16)),
    line: css(background),
    sign: css(accent),
    signInk: css(token("--accent-foreground")),
    marking: css(marking),
    ink: css(ink),
    alert: css(alert),
    blue: css(token("--lane-blue")),
    green: css(token("--lane-green")),
    landmark: css(mix(background, border, 0.32)),
    tree: css(mix(card, border, 0.26)),
    trunk: css(mix(card, border, 0.55)),
    buildings: [0.1, 0.18, 0.27].map((share) => tones(mix(card, border, share))),
    metal: tones(mix(card, border, 0.62)),
    traffic: tones(token("--traffic")),
    trafficMark: css(token("--traffic-mark")),
    lamp: css(mix(token("--traffic"), token("--traffic-mark"), 0.45)),
    stopped: tones(alert),
    player: tones(marking),
  };
}
