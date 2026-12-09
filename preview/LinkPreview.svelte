<script lang="ts">
  import Link from "graphite-ui/Link.svelte";
  import Button from "graphite-ui/Button.svelte";
  import ArrowRight from "carbon-icons-svelte/lib/ArrowRight.svelte";
  import Launch from "carbon-icons-svelte/lib/Launch.svelte";
  let disabled = $state(false);
  let inline = $state(false);
  let muted = $state(false);
  let visited = $state(false);
  let size = $state<"sm" | "md" | "lg">("md");
  let ref = $state<HTMLAnchorElement | null>(null);
  let clicks = $state(0);
  let focusCount = $state(0);
  let keydowns = $state(0);
  let explicitRel = $state<string | null | undefined>("author");
</script>

<section
  aria-label="Link 전체 계약"
  data-form-spacing="compact"
  class="items-start"
>
  <h2 class="type-heading-02">Link</h2>
  <div class="flex flex-wrap gap-05">
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (disabled = !disabled)}>비활성 전환</Button
    >
    <Button expressive={true} layout="inline" onclick={() => (inline = !inline)}
      >인라인 전환</Button
    >
    <Button expressive={true} layout="inline" onclick={() => (muted = !muted)}
      >색상 상속 전환</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (visited = !visited)}>방문 색상 전환</Button
    >
    <Button expressive={true} layout="inline" onclick={() => ref?.focus()}
      >바인딩 포커스</Button
    >
  </div>
  <label class="flex items-center gap-03 type-label-01"
    >크기
    <select
      aria-label="링크 크기"
      bind:value={size}
      class="bg-field text-text-primary p-03 border border-border-strong"
    >
      <option value="sm">sm</option><option value="md">md</option><option
        value="lg">lg</option
      >
    </select>
  </label>
  <div class="text-text-secondary">
    <Link
      bind:ref
      {disabled}
      {inline}
      {muted}
      {visited}
      {size}
      icon={ArrowRight}
      href="#link-destination"
      data-testid="controlled-link"
      onclick={() => clicks++}
      onfocus={() => focusCount++}
      onkeydown={() => keydowns++}>대상으로 이동</Link
    >
  </div>
  <output data-testid="link-events"
    >클릭 {clicks}, 포커스 {focusCount}, 키보드 {keydowns}</output
  >
  <Link href="#link-destination" data-testid="snippet-link" icon={ArrowRight}>
    사용자 아이콘
    {#snippet iconContent()}<Launch
        size={16}
        data-testid="custom-icon"
        aria-hidden="true"
      />{/snippet}
  </Link>
  <Link href="#link-destination" data-testid="external-link" target="_blank"
    >새 창 링크</Link
  >
  <Link
    href="#link-destination"
    data-testid="rel-link"
    target="_blank"
    rel={explicitRel}>명시적 rel</Link
  >
  <div class="flex flex-wrap gap-05">
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (explicitRel = null)}>rel null</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (explicitRel = undefined)}>rel undefined</Button
    >
    <Button expressive={true} layout="inline" onclick={() => (explicitRel = "")}
      >rel 빈 문자열</Button
    >
    <Button
      expressive={true}
      layout="inline"
      onclick={() => (explicitRel = "author")}>rel author</Button
    >
  </div>
  <Link
    href="#link-destination"
    data-testid="custom-color-link"
    style="--cds-link-text-color: var(--cds-text-secondary); --cds-link-hover-text-color: var(--cds-text-primary)"
    >사용자 색상</Link
  >
  <p class="type-body-01">
    문장 사이의 <Link inline icon={ArrowRight} href="#link-destination"
      >인라인 링크</Link
    >는 밑줄을 표시하고 아이콘을 숨깁니다.
  </p>
  <Link href="#link-destination" inline
    >문구가 긴 링크도 여러 줄에서 목적지를 충분히 설명할 수 있으며 좁은 화면에서
    잘리지 않고 전체 내용을 읽을 수 있습니다.</Link
  >
  <Link
    disabled
    href="#link-destination"
    size="lg"
    icon={ArrowRight}
    data-testid="disabled-link">비활성 링크</Link
  >
  <p id="link-destination">링크 대상</p>
</section>
