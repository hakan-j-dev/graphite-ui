<script lang="ts">
  import type { Component } from "svelte";

  // 선택한 예시만 불러와 다른 예시의 갱신과 마운트 상태를 분리한다.
  const requested =
    new URLSearchParams(window.location.search).get("component") ?? "loading";
  async function loadPreview(name: string): Promise<{ default: Component }> {
    const response = await fetch("/__component-previews");
    if (!response.ok) throw new Error("검증 예시 목록을 다시 읽어 주세요.");
    const files: string[] = await response.json();
    const selected = files.find(
      (file) =>
        file.split("/").at(-1)?.replace("Preview.svelte", "").toLowerCase() ===
        name.replaceAll("-", "").toLowerCase(),
    );
    if (!selected) throw new Error("아직 등록되지 않은 예시입니다: " + name);
    return import(/* @vite-ignore */ selected);
  }
  const preview = /^[a-z][a-z0-9-]*$/.test(requested)
    ? loadPreview(requested)
    : undefined;
  let theme = $state("white");
  let direction = $state("ltr");
  $effect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.setAttribute("theme", theme);
    document.documentElement.dir = direction;
  });
</script>

<main
  data-form-spacing="compact"
  class="min-block-dvh bg-background text-text-primary type-body-01 type-sans p-05"
>
  <header data-form-spacing="compact" class="items-start">
    <h1 class="type-heading-03">Carbon 컴포넌트 검증</h1>
    <label class="flex items-center gap-03 type-label-01">
      테마
      <select
        aria-label="테마"
        bind:value={theme}
        class="bg-field text-text-primary border border-border-strong px-03 py-02"
      >
        <option value="white">white</option><option value="g10">g10</option
        ><option value="g90">g90</option><option value="g100">g100</option>
      </select>
    </label>
    <label class="flex items-center gap-03 type-label-01">
      방향
      <select
        aria-label="방향"
        bind:value={direction}
        class="bg-field text-text-primary border border-border-strong px-03 py-02"
      >
        <option value="ltr">LTR</option><option value="rtl">RTL</option>
      </select>
    </label>
  </header>
  {#if preview}
    {#await preview}<p>
        예시를 불러오고 있습니다.
      </p>{:then module}<module.default />{:catch error}<p role="alert">
        {String(error)}
      </p>{/await}
  {:else}
    <p>아직 등록되지 않은 예시입니다: {requested}</p>
  {/if}
</main>
