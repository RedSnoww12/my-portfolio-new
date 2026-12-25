/** Capitals are 0.7em high: a baseline this far below the middle centres them. */
const BASELINE = 0.35;
const LINE_HEIGHT = 1.02;
const SMALLEST_LEGIBLE = 4;

interface Style {
  weight?: number;
  align?: CanvasTextAlign;
  maxWidth: number;
  /** The largest size allowed. Longer texts are set smaller, never squeezed. */
  size: number;
}

export type Lettering = ReturnType<typeof createLettering>;

/** Sets short texts on signs, in the typeface of the page. */
export function createLettering(context: CanvasRenderingContext2D, fontFamily: string) {
  const widths = new Map<string, number>();

  function widthOf(text: string, weight: number) {
    const key = weight + text;
    let width = widths.get(key);
    if (width === undefined) {
      context.font = `${weight} 100px ${fontFamily}`;
      width = context.measureText(text).width / 100;
      widths.set(key, width);
    }
    return width;
  }

  return {
    /** For letters one unit high. */
    widthOf,

    /** Writes lines centred on `y`. `scale` is the length of one unit on screen, in pixels. */
    write(
      lines: string[],
      x: number,
      y: number,
      { weight = 800, align = "center", maxWidth, size }: Style,
      scale: number,
    ) {
      const widest = Math.max(...lines.map((line) => widthOf(line, weight)));
      const fitted = Math.min(size, maxWidth / widest);
      if (fitted * scale < SMALLEST_LEGIBLE) return;

      context.font = `${weight} ${fitted}px ${fontFamily}`;
      context.textAlign = align;
      lines.forEach((line, index) => {
        const offset = (index - (lines.length - 1) / 2) * LINE_HEIGHT + BASELINE;
        context.fillText(line, x, y + offset * fitted);
      });
    },
  };
}

/** Breaks a text in two at the space nearest its middle, unless it is short enough for one line. */
export function breakInTwo(text: string, longest: number) {
  if (text.length <= longest) return [text];
  const spaces = [...text.matchAll(/ /g)].map(({ index }) => index);
  if (spaces.length === 0) return [text];
  const middle = spaces.reduce((best, space) =>
    Math.abs(space - text.length / 2) < Math.abs(best - text.length / 2) ? space : best,
  );
  return [text.slice(0, middle), text.slice(middle + 1)];
}
