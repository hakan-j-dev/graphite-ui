<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLFormAttributes } from "svelte/elements";

  // 원본처럼 서로 다른 매개변수를 받는 Svelte action을 한 배열에서 허용한다.
  export type FormAction = {
    action(
      node: HTMLFormElement,
      parameter?: unknown,
    ): void | {
      update?(parameter: unknown): void;
      destroy?(): void;
      $$_attributes?: Record<string, unknown>;
    };
  }["action"];
  export type FormActionEntry = FormAction | [FormAction, unknown];
  export type FormProps = Omit<HTMLFormAttributes, "children"> & {
    ref?: HTMLFormElement | null;
    actions?: ReadonlyArray<FormActionEntry>;
    children?: Snippet;
  };
</script>

<script lang="ts">
  import { onMount } from "svelte";
  let {
    ref = $bindable<HTMLFormElement | null>(null),
    actions = [],
    children,
    class: className,
    ...rest
  }: FormProps = $props();
  onMount(() => {
    if (!ref || actions.length === 0) return;
    const destroyers: (() => void)[] = [];
    for (const entry of actions) {
      const result = Array.isArray(entry)
        ? entry[0](ref, entry[1])
        : entry(ref);
      if (result && typeof result.destroy === "function")
        destroyers.push(result.destroy);
    }
    return () => {
      for (const destroy of destroyers) destroy();
    };
  });
</script>

<form bind:this={ref} {...rest} class={["cf-form-root", className]}>
  {@render children?.()}
</form>
