interface RgbaToHexResult {
  hex: string | null;
}

export function rgbaToHex(rgbaString: string): RgbaToHexResult {
  const rgbaValues: RegExpMatchArray | null = rgbaString.match(
    /^rgba?\((\d+),\s*(\d+),\s*(\d+),?\s*([0-1]?\.?\d*)?\)$/i
  );

  if (!rgbaValues) {
    return { hex: null }; // Invalid RGBA string
  }

  const r: number = parseInt(rgbaValues[1]);
  const g: number = parseInt(rgbaValues[2]);
  const b: number = parseInt(rgbaValues[3]);
  const a: number = parseFloat(rgbaValues[4] || "1"); // Default alpha to 1 if not provided

  // Convert to 2-digit hex
  const toHex = (c: number): string => {
    const hex: string = Math.round(c).toString(16);
    return hex.length === 1 ? "0" + hex : hex;
  };

  const hexR: string = toHex(r);
  const hexG: string = toHex(g);
  const hexB: string = toHex(b);
  const hexA: string = toHex(a * 255); // Convert alpha to 0-255 range and then to hex

  return { hex: `#${hexR}${hexG}${hexB}${hexA}` };
}
