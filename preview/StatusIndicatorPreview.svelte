<script lang="ts">
  import Button from "graphite-ui/Button.svelte";
  import StatusIndicator from "graphite-ui/StatusIndicator.svelte";
</script>

<section aria-label="상태 표시" class="flex flex-col items-start gap-05">
  <Button kind="ghost" layout="inline">이전 버튼</Button>
  <StatusIndicator
    compact
    hideTooltip
    kind="stable"
    label="완료"
    shapeDescription="완료된 상태"
    data-testid="static-status"
  />
  <Button kind="ghost" layout="inline">다음 버튼</Button>

  <div class="block-13 inline-full overflow-auto" data-testid="status-scroll">
    <div class="pt-05 pb-13" style:zoom={1.25} data-testid="status-zoom">
      <StatusIndicator
        compact
        autoAlign
        kind="stable"
        label="완료"
        align="right"
        data-testid="zoomed-status"
      />
    </div>
  </div>
</section>
