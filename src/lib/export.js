export async function exportSlideAsImage(
  element,
  filename = "github-wrapped.png",
) {
  const html2canvas = (await import("html2canvas")).default;

  const canvas = await html2canvas(element, {
    scale: 2, // 2x resolution for crisp sharing
    useCORS: true, // required for the GitHub avatar
    backgroundColor: null,
    logging: false,
  });

  const link = document.createElement("a");
  link.download = filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

// Stacks all slides vertically into a single tall PNG.
export async function exportFullWrapped(
  slideElements,
  filename = "github-wrapped-full.png",
) {
  const html2canvas = (await import("html2canvas")).default;

  const canvases = await Promise.all(
    slideElements.map((el) =>
      html2canvas(el, {
        scale: 2,
        useCORS: true,
        backgroundColor: null,
        logging: false,
      }),
    ),
  );

  const totalHeight = canvases.reduce((sum, c) => sum + c.height, 0);
  const width = canvases[0].width;

  const merged = document.createElement("canvas");
  merged.width = width;
  merged.height = totalHeight;
  const ctx = merged.getContext("2d");

  let y = 0;
  for (const c of canvases) {
    ctx.drawImage(c, 0, y);
    y += c.height;
  }

  const link = document.createElement("a");
  link.download = filename;
  link.href = merged.toDataURL("image/png");
  link.click();
}
