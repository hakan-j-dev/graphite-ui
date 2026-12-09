<script lang="ts">
  import Modal from "graphite-ui/Modal.svelte";
  import ComposedModal from "graphite-ui/ComposedModal.svelte";
  import ModalHeader from "graphite-ui/ModalHeader.svelte";
  import ModalBody from "graphite-ui/ModalBody.svelte";
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  let {
    open = $bindable(false),
    component,
  }: {
    open?: boolean;
    component: "modal" | "composed";
  } = $props();
</script>

{#snippet generic()}<button type="button">일반 중첩 장식</button>{/snippet}
<ComposedModal
  {open}
  aria-label="본문 AI의 바깥 모달"
  data-testid="modal-ai-scope-outer"
>
  <ModalHeader title="본문 AI의 바깥 모달" />
  <ModalBody>
    <AILabel aiText="BODY"
      ><AILabelContent>본문 AI 설명</AILabelContent></AILabel
    >
    <div data-testid="modal-ai-scope-target">
      {#if component === "modal"}
        <Modal bind:open modalHeading="일반 중첩 모달" decorator={generic}
          >일반 본문</Modal
        >
      {:else if component === "composed"}
        <ComposedModal
          bind:open
          aria-label="일반 중첩 모달"
          decorator={generic}
        >
          <ModalHeader title="일반 중첩 모달" />
          <ModalBody>일반 본문</ModalBody>
        </ComposedModal>
      {/if}
    </div>
  </ModalBody>
</ComposedModal>
