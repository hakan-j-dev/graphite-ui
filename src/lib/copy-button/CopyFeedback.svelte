<script lang="ts">
  import { animateCopyFeedback, type CopyAnimation } from "./copy.js";
  let { animation, text }: { animation?: CopyAnimation; text: string } =
    $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<span
  aria-hidden="true"
  use:animateCopyFeedback={{ phase: animation, caret: true }}
  class={[
    "cf-copy-feedback-caret absolute z-6000 inline-0 block-0 left-1/2 -bottom-(--cds-tooltip-icon-caret-gap) transform-[translate(-50%,100%)] [border-width:0_var(--cds-tooltip-icon-caret-width)_var(--cds-tooltip-icon-caret-height)] border-solid border-transparent border-b-background-inverse",
    animation ? "block" : "hidden",
  ]}
></span>
<span
  aria-hidden="true"
  use:animateCopyFeedback={{ phase: animation }}
  class={[
    "cf-copy-feedback type-body-compact-01 absolute z-6000 left-1/2 -bottom-(--cds-tooltip-icon-body-gap) transform-[translate(-50%,100%)] box-content inline-max min-inline-(--cds-tooltip-icon-min-width) max-inline-(--cds-tooltip-icon-max-width) block-auto mx-auto overflow-visible px-05 py-(--cds-tooltip-icon-padding-block) rounded-02 bg-background-inverse text-text-inverse text-start whitespace-normal wrap-break-word shadow-(--cds-tooltip-icon-shadow) [@media_screen_and_(prefers-contrast)]:border [@media_screen_and_(prefers-contrast)]:border-transparent after:absolute after:block after:content-[''] after:inline-full after:block-04 after:-top-04 after:left-0",
    animation ? "block" : "hidden",
  ]}>{text}</span
>
