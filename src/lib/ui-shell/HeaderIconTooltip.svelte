<script lang="ts">
  import PortalTooltip from "../tooltip/PortalTooltip.svelte";
  import {
    activeButtonTooltip,
    createTooltipHandoff,
    iconTooltipPortalGaps,
  } from "../tooltip/tooltip.js";

  let {
    anchor,
    label,
    align,
  }: {
    anchor: HTMLButtonElement | null;
    label: string;
    align: "start" | "end";
  } = $props();
  const id = $props.id();
  const identity = {};
  const handoff = createTooltipHandoff({
    activeTooltip: activeButtonTooltip,
    getId: () => identity,
  });
  const open = $derived($activeButtonTooltip === identity);
  $effect(() => {
    const button = anchor;
    if (!button || !label) return;
    const show = () => {
      handoff.cancel();
      handoff.claim();
    };
    const hide = () => {
      handoff.cancel();
      handoff.release();
    };
    const enter = () => handoff.scheduleEnter(() => {});
    const leave = () => handoff.scheduleLeave(handoff.release);
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.isComposing) hide();
    };
    button.addEventListener("focus", show);
    button.addEventListener("blur", hide);
    button.addEventListener("mouseenter", enter);
    button.addEventListener("mouseleave", leave);
    button.addEventListener("click", hide);
    document.addEventListener("keydown", escape);
    return () => {
      hide();
      button.removeEventListener("focus", show);
      button.removeEventListener("blur", hide);
      button.removeEventListener("mouseenter", enter);
      button.removeEventListener("mouseleave", leave);
      button.removeEventListener("click", hide);
      document.removeEventListener("keydown", escape);
    };
  });
</script>

{#if open}
  <PortalTooltip
    {anchor}
    {id}
    {open}
    direction="bottom"
    text={label}
    tooltipType="icon"
    onmouseenter={handoff.cancel}
    onmouseleave={() => handoff.scheduleLeave(handoff.release)}
    intrinsicAlign={align}
    {...iconTooltipPortalGaps("bottom", align)}
  />
{/if}
