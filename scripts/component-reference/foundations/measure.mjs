// 측정 대상마다 새 문서를 만들어 CSS 간섭을 막는다.
export async function styles(page, folder, kind, widths) {
  await page.goto("about:blank");
  await page.setContent("<!doctype html><html><body></body></html>");
  await page.addStyleTag({ path: folder + "/" + kind + ".css" });
  await page.addScriptTag({ path: folder + "/catalog.js" });
  const colors = await page.evaluate((kind) => {
    const { document: doc, catalog: c, getComputedStyle: css } = globalThis;
    const result = {};
    for (const theme of kind === "svelte" ? [] : c.themes) {
      const group = doc.body.appendChild(doc.createElement("section"));
      group.dataset.theme = theme;
      c.layers.forEach((layer, index) => {
        const parent = group.appendChild(doc.createElement("section"));
        if (kind === "carbon") parent.className = "cds--layer-" + layer;
        else parent.dataset.layer = String(index + 1);
        const sample = parent.appendChild(doc.createElement("span"));
        const values = (result[theme + "/" + (index + 1)] = {});
        for (const token of [...c.common, ...c.layered]) {
          const property = /^(background|layer|field)/.test(token)
            ? "backgroundColor"
            : token.startsWith("border")
              ? "borderTopColor"
              : token.startsWith("icon")
                ? "fill"
                : "color";
          const key = "--cds-" + token;
          sample.style[property] = "var(" + key + ")";
          const computed = css(sample);
          values[token] = computed.getPropertyValue(key).trim()
            ? computed[property]
            : null;
        }
      });
      group.remove();
    }
    for (const role of kind === "svelte"
      ? c.legacyRoles
      : kind === "prebuilt"
        ? c.selected
        : c.roles) {
      const row = doc.body.appendChild(doc.createElement("div"));
      row.className = (kind === "svelte" ? "bx--type-" : "type-") + role;
      row.textContent = "Carbon 한글 012";
    }
    return result;
  }, kind);
  const typography = {};
  for (const width of widths) {
    await page.setViewportSize({ width, height: 780 });
    typography[width] = await page.evaluate(async () => {
      const { document: doc, getComputedStyle: css } = globalThis;
      const output = {};
      const root = doc.documentElement;
      for (const mode of ["default", "shared"]) {
        if (mode === "shared") {
          root.style.setProperty("--font-family-sans", "system-ui, sans-serif");
          root.style.fontFamily = "system-ui, sans-serif";
          doc.body.style.fontFamily = "system-ui, sans-serif";
        }
        await doc.fonts.ready;
        const rows = (output[mode] = {});
        for (const el of [doc.body, ...doc.body.children]) {
          const style = css(el);
          const range = doc.createRange();
          range.selectNodeContents(el);
          rows[el === doc.body ? "body" : el.className.split("type-")[1]] = [
            style.fontSize,
            style.fontWeight,
            style.lineHeight,
            style.letterSpacing,
            style.fontFamily,
            range.getBoundingClientRect().width,
            style.textRendering,
            style.getPropertyValue("-webkit-font-smoothing"),
          ];
        }
      }
      root.removeAttribute("style");
      doc.body.removeAttribute("style");
      return output;
    });
  }
  const helperWeights = await page.evaluate(() => {
    const doc = globalThis.document;
    doc.body.style.fontWeight = "600";
    return Object.fromEntries(
      [
        ...doc.querySelectorAll(".type-helper-text-01,.type-helper-text-02"),
      ].map((el) => [el.className, globalThis.getComputedStyle(el).fontWeight]),
    );
  });
  return { colors, typography, helperWeights };
}

export async function graphics(page, folder, baseline) {
  await page.goto("about:blank");
  await page.addScriptTag({ path: folder + "/catalog.js" });
  return page.evaluate(async (baseline) => {
    const { document: doc, catalog } = globalThis;
    const draw = async (svg, size) => {
      const image = doc.createElement("img");
      image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      await image.decode();
      const canvas = doc.createElement("canvas");
      canvas.width = canvas.height = size;
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0, size, size);
      return context.getImageData(0, 0, size, size).data;
    };
    const output = [];
    const geometry = (value) => {
      const container = doc.createElement("div");
      container.innerHTML = value;
      const svg = container.querySelector("svg");
      return [
        svg.getAttribute("viewBox"),
        ...Array.from(svg.querySelectorAll("*"), (el) => [
          el.nodeName,
          ...el
            .getAttributeNames()
            .sort()
            .map((k) => [k, el.getAttribute(k)]),
        ]),
      ];
    };
    for (const {
      name,
      size,
      original,
      actual: product,
      base,
      changed,
    } of catalog.icons.samples) {
      const actual = baseline ? base : product;
      const [a, b] = await Promise.all([
        draw(original, size),
        draw(actual, size),
      ]);
      let pixels = 0;
      for (let k = 0; k < a.length; k += 4)
        if (
          a[k] !== b[k] ||
          a[k + 1] !== b[k + 1] ||
          a[k + 2] !== b[k + 2] ||
          a[k + 3] !== b[k + 3]
        )
          pixels++;
      const sameGeometry =
        JSON.stringify(geometry(original)) === JSON.stringify(geometry(actual));
      // 16배 확대에서 한쪽은 완전히 차고 다른 쪽은 완전히 비는 점이 있어야 내부 차이로 센다.
      let interior = 0;
      if (!sameGeometry) {
        const [left, right] = await Promise.all([
          draw(original, size * 16),
          draw(actual, size * 16),
        ]);
        for (let i = 3; i < left.length; i += 4)
          if (Math.abs(left[i] - right[i]) === 255) interior++;
      }
      output.push({ name, size, changed, sameGeometry, pixels, interior });
    }
    return output;
  }, baseline);
}

export async function movement(page, folder) {
  await page.goto("about:blank");
  await page.addScriptTag({ path: folder + "/catalog.js" });
  await page.addScriptTag({ path: folder + "/motion.js" });
  const result = [];
  for (const reducedMotion of ["no-preference", "reduce"]) {
    await page.emulateMedia({ reducedMotion });
    result.push(
      await page.evaluate(async () => {
        const { graphiteMotion: m, catalog, document: doc } = globalThis;
        const original = catalog.reference;
        const reduced = globalThis.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        const item = doc.body.appendChild(doc.createElement("button"));
        const durations = Object.fromEntries(
          Object.keys(original.durations).map((k) => [k, m.resolveDuration(k)]),
        );
        const output = {
          reduced,
          durations,
          easings: m.easings,
          panel: [m.panelDuration, m.panelEasing],
          events: [],
        };
        const menu = m.createMenuAnimation();
        for (const open of [true, false]) {
          const phase = open ? "enterEasing" : "exitEasing";
          const disclosure = m.disclosureTransition(open, reduced);
          const { name, mode } = original.disclosure[phase];
          // 브라우저의 베지어 계산을 기준으로 변환한 Svelte easing 함수를 검사한다.
          const timing = item.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 1000,
            easing: original.easings[name][mode],
          });
          timing.pause();
          const samples = [0, 0.1, 0.25, 0.5, 0.75, 0.9].map((p) => {
            timing.currentTime = p * 1000;
            return [
              timing.effect.getComputedTiming().progress,
              disclosure.easing(p),
            ];
          });
          timing.cancel();
          let completed = 0;
          menu.run(item, open, reduced, () => completed++);
          const [running] = item.getAnimations();
          const actual = running?.effect.getTiming();
          const keyframes = running?.effect
            .getKeyframes()
            .map(({ opacity, transform }) => ({ opacity, transform }));
          if (running)
            await new Promise((resolve) =>
              running.addEventListener("finish", resolve, { once: true }),
            );
          output.events.push({
            open,
            disclosure: disclosure.duration,
            samples,
            menu: actual ? [actual.duration, actual.easing] : null,
            keyframes,
            completed,
            state: item.dataset.motionState,
            inert: item.inert,
            hidden: item.getAttribute("aria-hidden"),
          });
        }
        item.remove();
        return output;
      }),
    );
  }
  return result;
}
