<script lang="ts">
  import Button from "graphite-ui/Button.svelte";
  import InlineNotification from "graphite-ui/InlineNotification.svelte";
  import ToastNotification from "graphite-ui/ToastNotification.svelte";
  import NotificationActionButton from "graphite-ui/NotificationActionButton.svelte";
  import NotificationButton from "graphite-ui/NotificationButton.svelte";
  import NotificationIcon from "graphite-ui/NotificationIcon.svelte";
  import NotificationQueue from "graphite-ui/NotificationQueue.svelte";
  import type { NotificationKind } from "graphite-ui/notification.js";
  import type { NotificationQueuePosition } from "graphite-ui/notification.js";
  let kind = $state<NotificationKind>("error");
  let lowContrast = $state(false);
  let fullWidth = $state(false);
  let hideCloseButton = $state(false);
  let cancelClose = $state(false);
  let snippets = $state(false);
  let pauseOnHover = $state(false);
  let layer = $state("1");
  let inlineOpen = $state(true);
  let toastOpen = $state(true);
  let timerOpen = $state(false);
  let events = $state<
    { source: string; type: string; timeout?: boolean; open?: boolean }[]
  >([]);
  let nativeEvents = $state({ click: 0, over: 0, enter: 0, leave: 0 });
  let actionCount = $state(0);
  let queue = $state<NotificationQueue>();
  let nextQueueId = 0;
  let position = $state<NotificationQueuePosition>("top-right");
  let result = $state("");
  const kinds: NotificationKind[] = [
    "error",
    "info",
    "info-square",
    "success",
    "warning",
    "warning-alt",
  ];
  const positions: NotificationQueuePosition[] = [
    "top-left",
    "top-center",
    "top-right",
    "bottom-left",
    "bottom-center",
    "bottom-right",
  ];
  function addQueue() {
    const id = `preview-${nextQueueId++}`;
    result =
      queue?.add({
        id,
        title: id,
        subtitle: "알림 큐",
        kind: "info",
        lowContrast: true,
      }) ?? "";
  }
</script>

<section data-form-spacing="compact" class="min-inline-0">
  <h2 class="type-heading-02">알림 전체 계약</h2>
  <div data-form-spacing="compact" class="flex flex-wrap">
    <label
      >알림 종류<select aria-label="알림 종류" bind:value={kind}
        >{#each kinds as value (value)}<option {value}>{value}</option
          >{/each}</select
      ></label
    >
    <label><input type="checkbox" bind:checked={lowContrast} />낮은 대비</label>
    <label><input type="checkbox" bind:checked={fullWidth} />전체 너비</label>
    <label
      ><input type="checkbox" bind:checked={hideCloseButton} />닫기 숨김</label
    >
    <label><input type="checkbox" bind:checked={cancelClose} />닫기 취소</label>
    <label
      ><input type="checkbox" bind:checked={snippets} />콘텐츠 snippet</label
    >
    <label
      ><input type="checkbox" bind:checked={pauseOnHover} />호버·포커스 일시
      정지</label
    >
    <label
      >알림 층<select aria-label="알림 층" bind:value={layer}
        ><option value="1">1</option><option value="2">2</option></select
      ></label
    >
    <label
      >큐 위치<select aria-label="큐 위치" bind:value={position}
        >{#each positions as value (value)}<option {value}>{value}</option
          >{/each}</select
      ></label
    >
  </div>
  <div class="flex flex-wrap gap-03">
    <Button
      layout="inline"
      onclick={() => {
        inlineOpen = true;
        toastOpen = true;
      }}>알림 다시 열기</Button
    >
    <Button
      layout="inline"
      onclick={() => {
        timerOpen = false;
        setTimeout(() => (timerOpen = true));
      }}>타이머 시작</Button
    >

    <Button layout="inline" onclick={() => (events = [])}>이벤트 비우기</Button>
    <Button layout="inline" onclick={addQueue}>큐 추가</Button>
    <Button
      layout="inline"
      onclick={() =>
        (result = queue?.add({ id: "preview-2", title: "중복 제목" }) ?? "")}
      >큐 중복 추가</Button
    >
    <Button
      layout="inline"
      onclick={() =>
        (result = String(
          queue?.update("preview-2", { id: "변경 불가", title: "수정한 알림" }),
        ))}>큐 수정</Button
    >
    <Button
      layout="inline"
      onclick={() => (result = String(queue?.remove("preview-2")))}
      >큐 제거</Button
    >
    <Button layout="inline" onclick={() => queue?.clear()}>큐 비우기</Button>
  </div>
  <div
    data-layer={layer}
    data-form-spacing="compact"
    class="bg-layer p-05 min-inline-0"
    data-testid="notification-layer"
  >
    <InlineNotification
      bind:open={inlineOpen}
      {kind}
      {lowContrast}
      {hideCloseButton}
      title="기본 제목"
      subtitle="기본 내용"
      data-testid="inline-notification"
      class="preview-inline"
      aria-label="네이티브 알림 이름"
      onclose={(event) => {
        events = [
          ...events,
          {
            source: "inline",
            type: event.type,
            timeout: event.detail.timeout,
            open: inlineOpen,
          },
        ];
        if (cancelClose) event.preventDefault();
      }}
      onclick={() => nativeEvents.click++}
      onmouseover={() => nativeEvents.over++}
      onmouseenter={() => nativeEvents.enter++}
      onmouseleave={() => nativeEvents.leave++}
    >
      {#snippet titleChildren()}{#if snippets}<em>제목 snippet</em>{:else}기본
          제목{/if}{/snippet}
      {#snippet subtitleChildren()}{#if snippets}<a href="#notification-target"
            >설명 링크</a
          >{:else}기본 내용{/if}{/snippet}
      {#snippet actions()}<NotificationActionButton
          data-testid="notification-action"
          onclick={() => actionCount++}>알림 행동</NotificationActionButton
        >{/snippet}
      {#if snippets}<span data-testid="inline-children">추가 내용</span>{/if}
    </InlineNotification>
    <ToastNotification
      {fullWidth}
      bind:open={toastOpen}
      {kind}
      {lowContrast}
      {hideCloseButton}
      title="토스트 제목"
      subtitle="토스트 내용"
      caption="시간 캡션"
      data-testid="toast-notification"
      onclose={(event) => {
        events = [
          ...events,
          {
            source: "toast",
            type: event.type,
            timeout: event.detail.timeout,
            open: toastOpen,
          },
        ];
        if (cancelClose) event.preventDefault();
      }}
    >
      {#snippet titleChildren()}{#if snippets}<em>토스트 제목 snippet</em
          >{:else}토스트 제목{/if}{/snippet}
      {#snippet subtitleChildren()}{#if snippets}<span>토스트 설명 snippet</span
          >{:else}토스트 내용{/if}{/snippet}
      {#snippet captionChildren()}{#if snippets}<time>캡션 snippet</time
          >{:else}시간 캡션{/if}{/snippet}
      {#if snippets}<a href="#notification-target">추가 링크</a>{/if}
    </ToastNotification>
  </div>
  <div data-form-spacing="compact" class="min-inline-0">
    <InlineNotification
      bind:open={timerOpen}
      timeout={1000}
      {pauseOnHover}
      title="자동 닫힘"
      data-testid="timer-notification"
      onclose={(event) => {
        events = [
          ...events,
          { source: "timer", type: event.type, timeout: event.detail.timeout },
        ];
        if (cancelClose) event.preventDefault();
      }}
    >
      {#snippet actions()}<NotificationActionButton data-testid="timer-action"
          >타이머 행동</NotificationActionButton
        >{/snippet}
    </InlineNotification>
  </div>
  <h3 class="type-heading-01">공개 아이콘과 닫기 버튼</h3>
  <div class="flex gap-05">
    {#each kinds as iconKind (iconKind)}<NotificationIcon
        kind={iconKind}
      />{/each}<NotificationButton
      iconDescription="독립 닫기"
      title="아이콘 제목"
      data-testid="standalone-notification-button"
    />
  </div>
  <p id="notification-target">알림 행동 도착 위치</p>
  <pre
    class="whitespace-pre-wrap break-all"
    data-testid="notification-state">{JSON.stringify({
      inlineOpen,
      toastOpen,
      timerOpen,
      actionCount,
      result,
      nativeEvents,
    })}</pre>
  <pre
    class="whitespace-pre-wrap break-all"
    data-testid="notification-events">{JSON.stringify(events)}</pre>
  <NotificationQueue
    bind:this={queue}
    {position}
    offsetTop="1rem"
    offsetBottom="1rem"
    offsetLeft="1rem"
    offsetRight="1rem"
  />
</section>
