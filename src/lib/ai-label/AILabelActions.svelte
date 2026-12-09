<script lang="ts" module>
  export type { AILabelActionsProps } from "./ai-label.js";
</script>

<script lang="ts">
  import ToggletipFooter from "../tooltip/ToggletipFooter.svelte";
  import type { AILabelActionsProps } from "./ai-label.js";
  let { children, class: className }: AILabelActionsProps = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<ToggletipFooter
  class={[
    "cf-ai-label-actions in-[.cf-ai-label]:absolute in-[.cf-ai-label]:justify-end in-[.cf-ai-label]:backdrop-filter-(--cds-ai-label-actions-backdrop-filter) in-[.cf-ai-label]:bg-(--cds-ai-label-actions-background) in-[.cf-ai-label]:rounded-ee-(--cds-ai-label-radius) in-[.cf-ai-label]:rounded-es-(--cds-ai-label-radius) in-[.cf-ai-label]:gap-x-0 in-[.cf-ai-label]:inline-full in-[.cf-ai-label]:inset-be-0 in-[.cf-ai-label]:inset-e-0 [.cf-ai-label_&_[data-carbon-button]:focus]:border-focus [.cf-ai-label_&_[data-carbon-button]:focus]:shadow-[inset_0_0_0_1px_var(--cds-focus),inset_0_0_0_2px_var(--cds-background)] [.cf-ai-label_&_[data-button-kind=primary]]:order-1 [.cf-ai-label_&_[data-button-kind=primary]]:rounded-ee-(--cds-ai-label-action-radius)",
    className,
  ]}
>
  {@render children?.()}
</ToggletipFooter>
