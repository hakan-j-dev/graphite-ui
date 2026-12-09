<script lang="ts">
  import Modal from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Modal/Modal.svelte";
  import "../../references/carbon-reference/node_modules/carbon-components-svelte/css/white.css";
  let open = $state(false);
  let events = $state<string[]>([]);
  let form = $state(false);
  let formSubmits = $state(0);
</script>

<!-- 고정 원본의 바깥 클릭·Escape와 초기 포커스를 실제 브라우저에서 대조한다. -->
<button type="button" id="original-modal-launcher" onclick={() => (open = true)}
  >고정 원본 모달 열기</button
>
<label><input type="checkbox" bind:checked={form} />고정 원본 폼 연결</label>
<output data-testid="original-modal-state"
  >{JSON.stringify({ open, events, formSubmits })}</output
>
<Modal
  id="original-modal"
  bind:open
  modalHeading="고정 원본 모달"
  primaryButtonText="저장"
  secondaryButtonText="취소"
  preventCloseOnClickOutside
  formId={form ? "original-modal-form" : undefined}
  on:open={() => (events = [...events, "open"])}
  on:close={(event) => (events = [...events, `close:${event.detail.trigger}`])}
  on:transitionend={(event) =>
    (events = [...events, `transition:${event.detail.open}`])}
  on:submit={() => (events = [...events, "submit"])}
  on:click:button--primary={() => (events = [...events, "primary"])}
>
  <p>바깥 클릭을 막은 뒤 포커스와 Escape 전달을 대조합니다.</p>
  {#if form}
    <form
      id="original-modal-form"
      onsubmit={(event) => {
        event.preventDefault();
        formSubmits++;
        events = [...events, "form"];
      }}
    >
      <label for="original-modal-name">고정 원본 이름</label><input
        id="original-modal-name"
      />
    </form>
  {/if}
</Modal>
