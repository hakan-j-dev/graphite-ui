<script lang="ts">
  import Header from "graphite-ui/Header.svelte";
  import HeaderBar from "graphite-ui/HeaderBar.svelte";
  import HeaderMenuButton from "graphite-ui/HeaderMenuButton.svelte";
  let open = $state(false);
  const standalone = new URLSearchParams(location.search).has("standalone");
</script>

{#if standalone}
  <HeaderBar aria-label="제품">
    <HeaderMenuButton
      label={open ? "Close menu" : "Open menu"}
      isActive={open}
      onclick={() => (open = !open)}
    />
  </HeaderBar>
{:else}
  <Header platformName="제품" persistentHamburgerMenu />
{/if}
