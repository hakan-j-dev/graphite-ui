<script lang="ts">
  import ContainedList from "graphite-ui/ContainedList.svelte";
  import ContainedListItem from "graphite-ui/ContainedListItem.svelte";
  import Button from "graphite-ui/Button.svelte";
  import Add from "carbon-icons-svelte/lib/Add.svelte";

  let size = $state<"sm" | "md" | "lg" | "xl">("md");
  let kind = $state<"on-page" | "disclosed">("on-page");
  let hidden = $state(false);
  let inset = $state(false);
  let disabled = $state(false);
  let mounted = $state(true);
  let count = $state(1);
  let clicks = $state(0);
  let actions = $state(0);
</script>

<section aria-label="ContainedList 전체 계약" data-form-spacing="compact">
  <h2 class="type-heading-02">ContainedList · ContainedListItem</h2>
  <div data-form-spacing="compact" class="items-start">
    <label
      >목록 크기<select aria-label="목록 크기" bind:value={size}>
        <option>sm</option><option>md</option><option>lg</option><option
          >xl</option
        >
      </select></label
    >
    <label
      >목록 종류<select aria-label="목록 종류" bind:value={kind}>
        <option>on-page</option><option>disclosed</option>
      </select></label
    >
    <Button expressive layout="inline" onclick={() => (hidden = !hidden)}
      >제목 숨김 전환</Button
    >
    <Button expressive layout="inline" onclick={() => (inset = !inset)}
      >안쪽 구분선 전환</Button
    >
    <Button expressive layout="inline" onclick={() => (disabled = !disabled)}
      >행 비활성 전환</Button
    >
    <Button
      expressive
      layout="inline"
      onclick={() => (count = count === 1 ? 4 : 1)}>동적 항목 전환</Button
    >
    <Button expressive layout="inline" onclick={() => (mounted = !mounted)}
      >목록 마운트 전환</Button
    >
  </div>
  <output data-testid="contained-events">행 {clicks}, 행동 {actions}</output>
  {#if mounted}
    <ContainedList
      {size}
      {kind}
      {inset}
      hideLabel={hidden}
      id="contained-main"
      labelText="배송 목록"
      data-testid="contained-main"
    >
      <ContainedListItem data-testid="contained-static"
        >읽기 전용 항목</ContainedListItem
      >
      <ContainedListItem
        interactive
        {disabled}
        icon={Add}
        onclick={() => clicks++}
        data-testid="contained-button"
      >
        행 전체 실행
        {#snippet action()}<Button
            layout="inline"
            kind="ghost"
            size="small"
            icon={Add}
            tooltipAlignment="end"
            iconDescription="행 보조 작업"
            onclick={() => actions++}
          />{/snippet}
      </ContainedListItem>
      <ContainedListItem
        href="#contained-target"
        target="_blank"
        data-testid="contained-link">링크 항목</ContainedListItem
      >
      {#each Array(count).keys() as index (index)}
        <ContainedListItem data-testid={`contained-dynamic-${index}`}>
          긴 이름과 상세 주소가 여러 줄로 늘어날 수 있는 배송 항목입니다. 제목과
          본문은 잘리지 않고 내용에 필요한 높이를 사용합니다.
          {#snippet iconContent()}<Add size={16} />{/snippet}
        </ContainedListItem>
      {/each}
    </ContainedList>
  {/if}
  <ContainedList
    id="contained-action"
    size="sm"
    hideLabel={hidden}
    labelText="행동이 있는 제목"
    data-testid="contained-action"
  >
    {#snippet labelChildren()}<span>슬롯 목록 제목</span>{/snippet}
    {#snippet action()}<Button
        layout="inline"
        kind="ghost"
        size="small"
        icon={Add}
        tooltipAlignment="end"
        iconDescription="제목 보조 작업"
        onclick={() => actions++}
      />{/snippet}
    <ContainedListItem>제목 행동과 숨김 제목</ContainedListItem>
  </ContainedList>
  <ContainedList labelText="" data-testid="contained-empty" />
  <div id="contained-target">링크 목적지</div>
</section>
