<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLFieldsetAttributes } from "svelte/elements";
  export type FormGroupProps = Omit<HTMLFieldsetAttributes, "children"> & {
    noMargin?: boolean;
    invalid?: boolean;
    message?: boolean;
    messageText?: string;
    legendText?: string;
    legendId?: string;
    children?: Snippet;
  };
</script>

<script lang="ts">
  import { getContext } from "svelte";
  import WarningFilled from "carbon-icons-svelte/lib/WarningFilled.svelte";
  import { formLabelClasses } from "./form.js";
  let {
    noMargin = false,
    invalid = false,
    disabled = false,
    message = false,
    messageText = "",
    legendText = "",
    legendId = "",
    children,
    class: className,
    ...rest
  }: FormGroupProps = $props();
  const generatedId = $props.id();
  const messageId = `form-group-message-${generatedId}`;
  const context = getContext<{ isFluid?: boolean } | undefined>("carbon:Form");
  const fluid = $derived(!!context?.isFluid);
</script>

<fieldset
  {disabled}
  data-invalid={invalid || undefined}
  aria-labelledby={rest["aria-labelledby"] ?? legendId}
  aria-describedby={message ? messageId : undefined}
  {...rest}
  class={[
    "cf-fieldset border-0 p-0",
    noMargin || fluid ? "m-0" : "mx-0 mt-0 mb-07",
    className,
  ]}
>
  {#if legendText}
    <legend
      id={legendId || rest["aria-labelledby"]}
      class={formLabelClasses(fluid)}>{legendText}</legend
    >
  {/if}
  {@render children?.()}
  {#if message}
    <div
      id={messageId}
      class={[
        "cf-form-group-message mt-02 flex items-start type-helper-text-01",
        invalid ? "text-text-error" : "text-text-secondary",
      ]}
    >
      {#if invalid}
        <WarningFilled
          size={16}
          aria-hidden="true"
          class="min-inline-05 fill-support-error mt-(--cds-form-group-icon-margin-top) me-02 mb-0 ms-(--cds-form-group-icon-margin-left)"
        />
      {/if}
      {messageText}
    </div>
  {/if}
</fieldset>
