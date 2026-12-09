<script lang="ts">
  import SkeletonText from "graphite-ui/SkeletonText.svelte";
  import SkeletonPlaceholder from "graphite-ui/SkeletonPlaceholder.svelte";
  import SkeletonIcon from "graphite-ui/SkeletonIcon.svelte";
  import Button from "graphite-ui/Button.svelte";
  let heading = $state(false);
  let paragraph = $state(false);
  let width = $state("100%");
  let lines = $state(3);
  let size = $state<number | string | undefined>();
  let explicit = $state(false);
  let mounted = $state(true);
  let callbacks = $state(0);
</script>

<div class="flex flex-col gap-09">
  <section aria-label="SkeletonText 계약" class="flex flex-col gap-05">
    <h2 class="type-heading-02">SkeletonText</h2>
    <div class="flex flex-wrap gap-05">
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (heading = !heading)}>제목 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (paragraph = !paragraph)}>문단 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (width = width === "100%" ? "240px" : "100%")}
        >너비 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (lines = lines === 3 ? 5 : 3)}>줄 수 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (mounted = !mounted)}>마운트 전환</Button
      >
    </div>
    <div data-testid="text-container" class="inline-full">
      {#if mounted}<SkeletonText
          {heading}
          {paragraph}
          {width}
          {lines}
          data-testid="skeleton-text"
          title="로딩 텍스트"
          onclick={() => callbacks++}
        />{/if}
    </div>
    <output data-testid="skeleton-events">콜백 {callbacks}회</output>
  </section>
  <section aria-label="SkeletonPlaceholder 계약" class="flex flex-col gap-05">
    <h2 class="type-heading-02">SkeletonPlaceholder</h2>
    <div class="flex flex-wrap gap-05">
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (size = size === undefined ? 128 : undefined)}
        >기본 크기 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (explicit = !explicit)}>명시 치수 전환</Button
      >
    </div>
    <div class="flex flex-wrap gap-05">
      <SkeletonPlaceholder
        {size}
        width={explicit ? "200px" : undefined}
        height={explicit ? 64 : undefined}
        data-testid="skeleton-placeholder"
      />
      <SkeletonPlaceholder
        size="4rem"
        height="2rem"
        data-testid="string-placeholder"
      />
      <SkeletonPlaceholder size={0} data-testid="zero-placeholder" />
    </div>
  </section>
  <section aria-label="SkeletonIcon 계약" class="flex flex-col gap-05">
    <h2 class="type-heading-02">SkeletonIcon</h2>
    <div class="flex flex-wrap items-center gap-05">
      <SkeletonIcon data-testid="default-skeleton-icon" />
      {#each [20, 24, 32, 18] as size (size)}<SkeletonIcon
          {size}
          data-testid={`skeleton-icon-${size}`}
        />{/each}
      <SkeletonIcon
        size={32}
        width={64}
        height={16}
        data-testid="overridden-skeleton-icon"
      />
    </div>
  </section>
</div>
