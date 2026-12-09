<script lang="ts">
  import { onDestroy, untrack } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import CheckmarkFilled from "carbon-icons-svelte/lib/CheckmarkFilled.svelte";
  import ErrorFilled from "carbon-icons-svelte/lib/ErrorFilled.svelte";
  import Loading from "./Loading.svelte";

  type Props = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    status?: "active" | "inactive" | "finished" | "error";
    description?: string;
    iconDescription?: string;
    successDelay?: number;
    delay?: number;
    onsuccess?: (event: CustomEvent<null>) => void;
  };
  let {
    status = "active",
    description,
    iconDescription,
    successDelay = 1500,
    delay = 0,
    onsuccess,
    class: className,
    ...rest
  }: Props = $props();
  let visible = $state(untrack(() => status !== "active" || delay <= 0));
  let timer: ReturnType<typeof setTimeout> | undefined;
  let successTimer: ReturnType<typeof setTimeout> | undefined;
  $effect(() => {
    clearTimeout(timer);
    if (status === "active") {
      visible = false;
      if (delay > 0) timer = setTimeout(() => (visible = true), delay);
      else visible = true;
    } else visible = true;
  });
  $effect(() => {
    clearTimeout(successTimer);
    if (status === "finished") {
      const success = () =>
        untrack(() =>
          onsuccess?.(new CustomEvent("success", { detail: null })),
        );
      if (successDelay > 0) successTimer = setTimeout(success, successDelay);
      else success();
    }
  });
  onDestroy(() => {
    clearTimeout(timer);
    clearTimeout(successTimer);
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
{#if visible}
  <div
    role={status === "error" ? "alert" : "status"}
    aria-live={status === "error" ? "assertive" : "polite"}
    {...rest}
    class={[
      "cf-inline-loading flex items-center inline-full min-block-07 text-text-secondary",
      className,
    ]}
  >
    <div
      class="cf-inline-loading__animation relative flex shrink-0 items-center justify-center me-03"
    >
      {#if status === "error"}
        <ErrorFilled
          size={16}
          title={iconDescription || status}
          class="cf-inline-loading--error fill-support-error"
        />
      {:else if status === "finished"}
        <CheckmarkFilled
          size={16}
          title={iconDescription || status}
          class="cf-inline-loading__checkmark-container fill-support-success"
        />
      {:else}
        <Loading
          small
          description={iconDescription}
          withOverlay={false}
          active={status === "active"}
        />
      {/if}
    </div>
    {#if description}<div class="cf-inline-loading__text type-label-02">
        {description}
      </div>{/if}
  </div>
{/if}
