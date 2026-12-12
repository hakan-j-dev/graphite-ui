<script lang="ts">
  import "../../../references/carbon-reference/node_modules/carbon-components-svelte/css/all.css";
  import Header from "../../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/Header.svelte";
  import HeaderAction from "../../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/HeaderAction.svelte";
  import HeaderSearch from "../../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/HeaderSearch.svelte";
  import HeaderUtilities from "../../../references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/HeaderUtilities.svelte";
  import Notification from "carbon-icons-svelte/lib/Notification.svelte";
  import UserAvatar from "carbon-icons-svelte/lib/UserAvatar.svelte";
  const params = new URLSearchParams(location.search);
  const mode = params.get("mode");
  const theme = params.get("theme") === "g100" ? "classic" : undefined;
</script>

<Header {theme} platformName="제품" href="#home" uiShellAriaLabel="제품">
  <HeaderUtilities>
    {#if mode === "search"}
      <HeaderSearch
        labelText="검색"
        placeholder="검색어"
        results={[
          { href: "#1", text: "항목 가" },
          { href: "#2", text: "항목 나" },
        ]}
      />
    {:else}
      <HeaderAction aria-label="알림" iconDescription="알림" icon={Notification}
        ><span>알림 목록</span></HeaderAction
      >
      <HeaderAction text="도움말" icon={null} closeIcon={null}
        ><span>도움말 목록</span></HeaderAction
      >
      <HeaderAction text="내 계정" icon={UserAvatar}
        ><span>계정 설정</span></HeaderAction
      >
    {/if}
  </HeaderUtilities>
</Header>
