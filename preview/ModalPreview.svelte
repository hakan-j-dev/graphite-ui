<script lang="ts">
  import Send from "carbon-icons-svelte/lib/Send.svelte";
  import Modal from "graphite-ui/Modal.svelte";
  import ComposedModal from "graphite-ui/ComposedModal.svelte";
  import ModalHeader from "graphite-ui/ModalHeader.svelte";
  import ModalBody from "graphite-ui/ModalBody.svelte";
  import ModalFooter from "graphite-ui/ModalFooter.svelte";
  import Dropdown from "graphite-ui/Dropdown.svelte";
  import Button from "graphite-ui/Button.svelte";
  import type { ModalSecondaryButton, ModalSize } from "graphite-ui/modal.js";
  let open = $state(
    new URLSearchParams(window.location.search).get("initial") === "1",
  );
  let size = $state<ModalSize | undefined>(undefined);
  let danger = $state(false);
  let alert = $state(false);
  let passive = $state(false);
  let fullWidth = $state(false);
  let hideCloseButton = $state(false);
  let hasForm = $state(false);
  let linkedForm = $state(false);
  let scrolling = $state(false);
  let hasLabel = $state(false);
  let primaryDisabled = $state(false);
  let primaryLoading = $state(false);
  let secondaryLoading = $state(false);
  let secondaryButtonCount = $state(1);
  let useIcon = $state(false);
  let preventOutside = $state(false);
  let preventClose = $state(false);
  let submitOnEnter = $state(true);
  let focusMode = $state("default");
  let rootRef = $state<HTMLDivElement | null>(null);
  let events = $state<string[]>([]);
  let formSubmits = $state(0);
  let nativeClicks = $state(0);
  let sourceValue = $state("보존한 값");
  let dropdownValue = $state("");
  let composedOpen = $state(false);
  let composedDanger = $state(false);
  let composedNoFocus = $state(false);
  let cancelSecondary = $state(false);
  let composedArray = $state(false);
  let composedRef = $state<HTMLDivElement | null>(null);
  let composedBody = $state<HTMLDivElement | null>(null);
  let composedEvents = $state<string[]>([]);
  const options = [
    { id: "first", text: "첫 번째 선택" },
    { id: "second", text: "두 번째 선택" },
    { id: "third", text: "세 번째 선택" },
  ];
  const secondaryActions: ModalSecondaryButton[] = [
    { text: "임시 저장", kind: "ghost" },
    { text: "나중에" },
    { text: "계속" },
  ];
  const longRows = Array.from({ length: 48 }, (_value, index) => index);
</script>

<section data-form-spacing="compact" class="py-05">
  <h2 class="type-heading-03">Modal 공개 계약</h2>
  <div class="flex flex-wrap" data-form-spacing="compact">
    <label
      >크기<select aria-label="모달 크기" bind:value={size}
        ><option value={undefined}>기본</option><option value="xs">xs</option
        ><option value="sm">sm</option><option value="lg">lg</option></select
      ></label
    >
    <label><input type="checkbox" bind:checked={danger} />위험 모달</label>
    <label><input type="checkbox" bind:checked={alert} />긴급 모달</label>
    <label><input type="checkbox" bind:checked={passive} />수동형 모달</label>
    <label><input type="checkbox" bind:checked={fullWidth} />전체 본문</label>
    <label
      ><input type="checkbox" bind:checked={hideCloseButton} />닫기 숨김</label
    >
    <label><input type="checkbox" bind:checked={hasForm} />원본 입력 표시</label
    >
    <label><input type="checkbox" bind:checked={linkedForm} />폼 연결</label>
    <label><input type="checkbox" bind:checked={scrolling} />스크롤 본문</label>
    <label><input type="checkbox" bind:checked={hasLabel} />상위 라벨</label>
    <label
      ><input type="checkbox" bind:checked={primaryDisabled} />주 행동 비활성</label
    >
    <label
      ><input type="checkbox" bind:checked={primaryLoading} />주 행동 로딩</label
    >
    <label
      ><input type="checkbox" bind:checked={secondaryLoading} />보조 행동 로딩</label
    >
    <label
      >보조 행동 수<select
        aria-label="보조 행동 수"
        bind:value={secondaryButtonCount}
      >
        <option value={1}>한 개</option>
        <option value={2}>두 개</option>
        <option value={3}>세 개</option>
      </select></label
    >
    <label><input type="checkbox" bind:checked={useIcon} />주 행동 아이콘</label
    >
    <label
      ><input type="checkbox" bind:checked={preventOutside} />바깥 닫기 차단</label
    >
    <label><input type="checkbox" bind:checked={preventClose} />닫기 취소</label
    >
    <label
      ><input type="checkbox" bind:checked={submitOnEnter} />Enter 제출</label
    >
    <label
      >포커스<select aria-label="초기 포커스" bind:value={focusMode}
        ><option value="default">기본</option><option value="custom"
          >지정</option
        ><option value="none">생략</option></select
      ></label
    >
  </div>
  <Button
    id="source-modal-launcher"
    layout="inline"
    onclick={() => {
      events = [];
      formSubmits = 0;
      open = true;
    }}>공용 모달 열기</Button
  >
  <output class="block wrap-anywhere" data-testid="modal-source-state"
    >{JSON.stringify({
      open,
      events,
      formSubmits,
      nativeClicks,
      sourceValue,
      ref: rootRef?.tagName,
    })}</output
  >
  <Modal
    nativeSurface={new URLSearchParams(window.location.search).has("native")}
    id="source-modal"
    bind:open
    bind:ref={rootRef}
    {size}
    {danger}
    {alert}
    passiveModal={passive}
    {fullWidth}
    {hideCloseButton}
    {hasForm}
    hasScrollingContent={scrolling}
    modalHeading="공용 모달"
    modalLabel={hasLabel ? "작업 문맥" : undefined}
    iconDescription="공용 모달 닫기"
    primaryButtonText="저장"
    primaryButtonIcon={useIcon ? Send : undefined}
    primaryButtonDisabled={primaryDisabled}
    primaryButtonLoading={primaryLoading}
    primaryButtonLoadingDescription="저장 처리 중"
    secondaryButtonText="취소"
    secondaryButtonLoading={secondaryLoading}
    secondaryButtonLoadingDescription="취소 처리 중"
    secondaryButtons={secondaryButtonCount > 1
      ? secondaryActions.slice(0, secondaryButtonCount)
      : []}
    shouldSubmitOnEnter={submitOnEnter}
    formId={linkedForm ? "source-modal-form" : undefined}
    preventCloseOnClickOutside={preventOutside}
    selectorPrimaryFocus={focusMode === "none"
      ? null
      : focusMode === "custom"
        ? "#modal-custom-focus"
        : undefined}
    class="source-custom-class"
    style="--modal-preview-marker:preserved"
    data-native="modal"
    onopen={() => (events = [...events, `open:${open}`])}
    onclose={(event) => {
      events = [
        ...events,
        `close:${event.detail.trigger}:${open}:${event.cancelable}`,
      ];
      if (preventClose) event.preventDefault();
    }}
    onsubmit={() => (events = [...events, "submit"])}
    onclickbuttonprimary={() => (events = [...events, "primary"])}
    onclickbuttonsecondary={(event) =>
      (events = [
        ...events,
        `secondary:${event.detail.text}:${event.cancelable}`,
      ])}
    ontransitionend={(event) =>
      (events = [...events, `transition:${event.detail.open}`])}
    onclick={() => nativeClicks++}
  >
    {#snippet heading()}<span>사용자 <strong>제목</strong></span>{/snippet}
    {#snippet label()}<span>사용자 라벨</span>{/snippet}
    <p>모달 안의 모든 원본 행동과 포커스를 확인합니다.</p>
    <div class="flex flex-wrap gap-03 mb-05">
      <Button
        id="modal-custom-focus"
        layout="inline"
        onclick={() => nativeClicks++}>지정 포커스</Button
      >
      <Button layout="inline" onclick={() => (open = false)}>코드로 닫기</Button
      >
      <Button layout="inline" onclick={() => (preventClose = false)}
        >닫기 취소 해제</Button
      >
      <a href="#modal-link-target">본문 링크</a>
    </div>
    {#if hasForm}
      <form
        id="source-modal-form"
        data-form-spacing="contained"
        onsubmit={(event) => {
          event.preventDefault();
          formSubmits++;
        }}
      >
        <label for="source-modal-name">원본 이름</label>
        <input id="source-modal-name" bind:value={sourceValue} />
        <label for="source-modal-note">원본 메모</label>
        <textarea id="source-modal-note"></textarea>
        <label for="source-modal-select">원본 분류</label>
        <select id="source-modal-select"
          ><option>분류 1</option><option>분류 2</option></select
        >
        <Dropdown
          id="source-modal-dropdown"
          labelText="모달 선택"
          items={options}
          bind:selectedId={dropdownValue}
        />
      </form>
    {/if}
    {#if scrolling}
      {#each longRows as index (index)}<p>
          긴 본문 {index + 1}. 머리글과 행동은 유지하고 이 본문만 세로로
          스크롤합니다.
        </p>{/each}
      <Button id="source-modal-last" layout="inline">본문 마지막 행동</Button>
    {/if}
    <span id="modal-link-target"></span>
  </Modal>
</section>

<section data-form-spacing="compact" class="py-05">
  <h2 class="type-heading-03">ComposedModal 공개 계약</h2>
  <div class="flex flex-wrap" data-form-spacing="compact">
    <label
      ><input type="checkbox" bind:checked={composedDanger} />조합 위험</label
    >
    <label
      ><input type="checkbox" bind:checked={composedNoFocus} />조합 포커스 생략</label
    >
    <label
      ><input type="checkbox" bind:checked={cancelSecondary} />보조 닫기 취소</label
    >
    <label
      ><input type="checkbox" bind:checked={composedArray} />조합 보조 두 개</label
    >
  </div>
  <Button
    id="composed-launcher"
    layout="inline"
    onclick={() => {
      composedEvents = [];
      composedOpen = true;
    }}>조합 모달 열기</Button
  >
  <output class="block wrap-anywhere" data-testid="modal-composed-state"
    >{JSON.stringify({
      open: composedOpen,
      events: composedEvents,
      ref: composedRef?.tagName,
      bodyRef: composedBody?.id,
    })}</output
  >
  <ComposedModal
    id="composed-modal"
    bind:open={composedOpen}
    bind:ref={composedRef}
    danger={composedDanger}
    alert
    selectorPrimaryFocus={composedNoFocus ? null : undefined}
    size="sm"
    containerClass="composed-custom-container"
    data-native="composed"
    onopen={() => (composedEvents = [...composedEvents, "open"])}
    onclose={(event) =>
      (composedEvents = [...composedEvents, `close:${event.detail.trigger}`])}
    onsubmit={() => (composedEvents = [...composedEvents, "submit"])}
    onclickbuttonprimary={() =>
      (composedEvents = [...composedEvents, "primary"])}
  >
    <ModalHeader
      title="조합 모달"
      label="조합 문맥"
      labelClass="custom-label"
      titleClass="custom-title"
      closeClass="custom-close"
      closeIconClass="custom-close-icon"
      iconDescription="조합 모달 닫기"
      onclick={() => (composedEvents = [...composedEvents, "close-click"])}
      ><p class="type-label-01">추가 머리글</p></ModalHeader
    >
    <ModalBody
      id="composed-body"
      bind:ref={composedBody}
      hasScrollingContent
      hasForm
      data-native="body"
    >
      <label for="composed-name">조합 이름</label><input
        id="composed-name"
        value="조합 값"
      />
      <Button layout="inline" onclick={() => (cancelSecondary = false)}
        >보조 취소 해제</Button
      >
      {#each longRows as index (index)}<p>
          조합 본문 {index + 1}. 스크롤과 접근성 이름을 확인합니다.
        </p>{/each}
    </ModalBody>
    <ModalFooter
      primaryButtonText="조합 저장"
      secondaryButtonText="조합 취소"
      secondaryButtons={composedArray
        ? [{ text: "조합 임시 저장" }, { text: "조합 나중에" }]
        : []}
      primaryClass="custom-primary"
      secondaryClass="custom-secondary"
      danger={composedDanger}
      onclickbuttonsecondary={(event) => {
        composedEvents = [
          ...composedEvents,
          `secondary:${event.detail.text}:${event.cancelable}`,
        ];
        if (cancelSecondary) event.preventDefault();
      }}
    />
  </ComposedModal>
</section>
