<script lang="ts">
  import Button from "graphite-ui/Button.svelte";
  import ActionableNotification from "graphite-ui/ActionableNotification.svelte";
  import Callout from "graphite-ui/Callout.svelte";
  import type { NotificationKind } from "graphite-ui/notification.js";
  let open = $state(false),
    inline = $state(false),
    lowContrast = $state(false),
    hideCloseButton = $state(false),
    closeOnEscape = $state(true),
    hasFocus = $state(true),
    cancel = $state(false),
    titleVisible = $state(true),
    customRole = $state(false);
  let kind = $state<NotificationKind>("error");
  let count = $state(0),
    calloutCount = $state(0),
    events = $state<string[]>([]);
  const kinds: NotificationKind[] = [
    "error",
    "info",
    "info-square",
    "success",
    "warning",
    "warning-alt",
  ];
</script>

<section data-form-spacing="compact" class="min-inline-0">
  <h2 class="type-heading-02">Actionable과 Callout</h2>
  <div data-form-spacing="compact">
    <label><input type="checkbox" bind:checked={inline} />인라인 형태</label>
    <label><input type="checkbox" bind:checked={lowContrast} />낮은 대비</label>
    <label
      ><input type="checkbox" bind:checked={hideCloseButton} />닫기 숨김</label
    >
    <label
      ><input type="checkbox" bind:checked={closeOnEscape} />Escape 닫기</label
    >
    <label><input type="checkbox" bind:checked={hasFocus} />초기 포커스</label>
    <label><input type="checkbox" bind:checked={cancel} />닫기 취소</label>
    <label><input type="checkbox" bind:checked={titleVisible} />제목 표시</label
    >
    <label
      ><input type="checkbox" bind:checked={customRole} />일반 상태 역할</label
    >
    <label
      >알림 종류<select aria-label="알림 종류" bind:value={kind}
        >{#each kinds as value (value)}<option {value}>{value}</option
          >{/each}</select
      ></label
    >
  </div>
  <div class="flex flex-wrap gap-03">
    <Button layout="inline" onclick={() => (open = true)}>행동 알림 열기</Button
    ><Button layout="inline" onclick={() => (open = false)}
      >외부에서 닫기</Button
    >
  </div>
  <ActionableNotification
    bind:open
    {inline}
    {lowContrast}
    {hideCloseButton}
    {closeOnEscape}
    {hasFocus}
    {kind}
    title={titleVisible ? "변경을 확인하세요" : ""}
    subtitle="계속하려면 내용을 확인하세요"
    caption="추가 안내"
    actionButtonLabel="내용 확인"
    aria-label="행동 알림 닫기"
    statusIconDescription="확인할 상태"
    role={customRole ? "status" : "alertdialog"}
    data-testid="actionable-notification"
    onactionbuttonclick={() => count++}
    onclosebuttonclick={(event) =>
      (events = [...events, `button:${event.type}`])}
    onclose={(event) => {
      events = [...events, `close:${event.type}`];
      if (cancel) return false;
    }}
  >
    <a href="#variant-target">본문 링크</a>
  </ActionableNotification>
  <Callout
    {kind}
    {lowContrast}
    title="지정 전에 확인하세요"
    titleId="callout-title"
    subtitle="이 정보는 페이지에 계속 표시됩니다"
    actionButtonLabel="안내 확인"
    statusIconDescription="안내 상태"
    onactionbuttonclick={() => calloutCount++}
    data-testid="callout"
  >
    <a href="#variant-target" aria-describedby="callout-title">관련 안내</a>
  </Callout>
  <p id="variant-target">안내 도착 위치</p>
  <pre
    class="whitespace-pre-wrap break-all"
    data-testid="variant-state">{JSON.stringify({
      open,
      count,
      calloutCount,
      events,
    })}</pre>
</section>
