// 숫자와 실제 화면을 따로 비교한다. 면적과 색이 다른 픽셀 수를 원본 크기에서 센다.
export default async function pixels(page, cases) {
  await page.goto(
    "http://127.0.0.1:5178/output/playwright/carbon-header/global-react.json",
  );
  return await page.evaluate(async (cases) => {
    const read = async (path) => {
      const image = new globalThis.Image();
      image.src = path;
      await image.decode();
      const canvas = globalThis.document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      context.drawImage(image, 0, 0);
      return context.getImageData(0, 0, canvas.width, canvas.height);
    };
    const output = {};
    for (const [key, a, b, icons, alternate] of cases) {
      const [reference, rendered] = await Promise.all([read(a), read(b)]);
      const { width, height } = reference;
      if (width !== rendered.width || height !== rendered.height)
        throw new Error(key + " 캡처 크기가 다릅니다.");
      let total = 0;
      const controls = Object.fromEntries(icons.map(([name]) => [name, 0]));
      for (let i = 0; i < reference.data.length; i += 4) {
        if (
          reference.data[i] === rendered.data[i] &&
          reference.data[i + 1] === rendered.data[i + 1] &&
          reference.data[i + 2] === rendered.data[i + 2] &&
          reference.data[i + 3] === rendered.data[i + 3]
        )
          continue;
        total++;
        const x = (i / 4) % width,
          y = Math.floor(i / 4 / width);
        for (const [name, left, top, w, h] of icons)
          if (x >= left && x < left + w && y >= top && y < top + h)
            controls[name]++;
      }
      output[key] = { total, area: width * height, controls };
      if (alternate) {
        const [image, sourceX, actualX] = alternate;
        const baseline = await read(image);
        // Svelte 전용 검색은 아래 여백 2px로 React 전역 버튼보다 아이콘 중심이 1px 높다.
        const shift = key.endsWith("-hover") ? 1 : 0;
        let changed = 0,
          positioned = 0;
        for (let y = 0; y < 48; y++)
          for (let x = 0; x < 48; x++) {
            const left = (width * y + sourceX + x) * 4;
            const right = (width * y + actualX + x) * 4;
            if (
              [0, 1, 2, 3].some(
                (i) => baseline.data[left + i] !== rendered.data[right + i],
              )
            )
              changed++;
            const adjusted =
              y >= 14 && y < 34 ? left + shift * width * 4 : left;
            if (
              [0, 1, 2, 3].some(
                (i) => baseline.data[adjusted + i] !== rendered.data[right + i],
              )
            )
              positioned++;
          }
        output[key].searchAligned = changed;
        output[key].searchPositioned = positioned;
      }
    }
    return output;
  }, cases);
}
