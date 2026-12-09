<script lang="ts">
  import { onDestroy } from "svelte";
  import Loading from "graphite-ui/Loading.svelte";
  import InlineLoading from "graphite-ui/InlineLoading.svelte";
  import Button from "graphite-ui/Button.svelte";

  let active = $state(true);
  let small = $state(false);
  let overlay = $state(false);
  let delayed = $state(false);
  let status = $state<"active" | "inactive" | "finished" | "error">("active");
  let successCount = $state(0);
  let inlineDelay = $state(0);
  let mounted = $state(true);
  let eventCount = $state(0);
  let timeout: ReturnType<typeof setTimeout> | undefined;
  function showOverlay() {
    overlay = true;
    clearTimeout(timeout);
    timeout = setTimeout(() => (overlay = false), 1200);
  }
  onDestroy(() => clearTimeout(timeout));
</script>

<div class="flex flex-col gap-09">
  <section class="flex flex-col gap-05" aria-label="Loading 상태">
    <h2 class="type-heading-02">Loading</h2>
    <div class="flex flex-wrap gap-05">
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (active = !active)}>활성 전환</Button
      >
      <Button expressive={true} layout="inline" onclick={() => (small = !small)}
        >크기 전환</Button
      >
      <Button expressive={true} layout="inline" onclick={showOverlay}
        >오버레이 1.2초 표시</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (delayed = !delayed)}>지연 시작·취소</Button
      >
    </div>
    <div data-testid="controlled-loading">
      <Loading
        {active}
        {small}
        withOverlay={false}
        description="주문 목록 불러오는 중"
      />
    </div>
    <div data-testid="delayed-loading">
      <Loading
        small
        active={delayed}
        delay={250}
        withOverlay={false}
        description="지연 로딩"
      />
    </div>
    {#if overlay}<Loading description="화면을 불러오는 중" />{/if}
    <div class="flex items-center gap-07" aria-label="로딩 크기 비교">
      <Loading withOverlay={false} description="기본 크기" />
      <Loading withOverlay={false} small description="작은 크기" />
      <Loading withOverlay={false} active={false} description="종료된 로딩" />
    </div>
  </section>
  <section class="flex flex-col gap-05" aria-label="InlineLoading 상태">
    <h2 class="type-heading-02">InlineLoading</h2>
    <div class="flex flex-wrap gap-05">
      {#each ["active", "inactive", "finished", "error"] as next (next)}
        <Button
          expressive={true}
          layout="inline"
          onclick={() => (status = next as typeof status)}>{next}</Button
        >
      {/each}
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (inlineDelay = inlineDelay ? 0 : 300)}
        >인라인 지연 전환</Button
      >
      <Button
        expressive={true}
        layout="inline"
        onclick={() => (mounted = !mounted)}>마운트 전환</Button
      >
    </div>
    <output data-testid="success-count">성공 알림 {successCount}회</output>
    <output data-testid="pointer-count">포인터 이벤트 {eventCount}회</output>
    <div data-testid="controlled-inline">
      {#if mounted}
        <InlineLoading
          {status}
          delay={inlineDelay}
          successDelay={150}
          description={`처리 상태: ${status}`}
          iconDescription="처리 결과"
          onsuccess={() => successCount++}
          onclick={() => eventCount++}
        />
      {/if}
    </div>
    <InlineLoading
      status="active"
      description="불러오는 항목의 이름이 길어도 다음 줄에서 전체 처리 상태 설명을 읽을 수 있습니다. 길이가 긴 문장으로 좁은 화면의 줄바꿈을 확인합니다."
    />
    <InlineLoading status="inactive" description="비활성" />
    <InlineLoading status="finished" description="완료" />
    <InlineLoading status="error" description="오류" />
    <InlineLoading
      status="error"
      role="status"
      aria-live="off"
      description="명시적 접근성 속성"
    />
    <InlineLoading />
  </section>
</div>
