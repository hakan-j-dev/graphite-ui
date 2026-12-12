<script lang="ts">
  import "graphite-ui/styles.css";
  import {
    Header,
    HeaderUtilities,
    HeaderGlobalAction,
    HeaderAction,
    MenuButton,
    MenuItem,
    Button,
    HeaderNav,
    HeaderNavMenu,
    HeaderNavItem,
    HeaderSearch,
    HeaderPanel,
    HeaderMenuButton,
    HeaderBar,
    HeaderName,
  } from "graphite-ui";
  import Notification from "graphite-ui/icons/Notification.js";
  import Settings from "graphite-ui/icons/Settings.js";
  import Add from "graphite-ui/icons/Add.js";
  import UserAvatar from "graphite-ui/icons/UserAvatar.js";
  const params = new URLSearchParams(location.search);
  const mode = params.get("mode");
  const nav = mode === "nav" || mode === "default";
  const theme = params.get("theme") === "g100" ? "classic" : undefined;
  let menu = $state(false),
    panel = $state(false);
</script>

{#if nav}
  <HeaderBar
    data-theme={theme === "classic" ? "g100" : undefined}
    aria-label="제품"
  >
    <HeaderMenuButton
      label="탐색"
      isActive={menu}
      onclick={() => (menu = !menu)}
    />
    <HeaderName href="#home">제품</HeaderName>
    <HeaderNav aria-label="메인">
      <HeaderNavItem text="일정" href="#first" isSelected />
      <HeaderNavItem text="회원" href="#second" />
      <HeaderNavMenu text="관리"
        ><HeaderNavItem text="계정" href="#user" /><HeaderNavItem
          text="그룹"
          href="#group"
        /></HeaderNavMenu
      >
    </HeaderNav>
    <HeaderUtilities
      ><Button kind="ghost" size="default" icon={Add}>추가</Button
      ></HeaderUtilities
    >
  </HeaderBar>
{:else}
  <Header {theme} platformName="제품" href="#home" uiShellAriaLabel="제품">
    <HeaderUtilities>
      {#if mode === "action"}
        <HeaderAction
          aria-label="알림"
          iconDescription="알림"
          icon={Notification}><span>알림 목록</span></HeaderAction
        >
        <HeaderAction text="도움말"
          >{#snippet iconChildren()}{/snippet}{#snippet closeIconChildren()}{/snippet}<span
            >도움말 목록</span
          ></HeaderAction
        >
        <HeaderAction text="내 계정" icon={UserAvatar}
          ><span>계정 설정</span></HeaderAction
        >
      {:else if mode === "search"}
        <HeaderSearch
          labelText="검색"
          placeholder="검색어"
          results={[
            { href: "#1", text: "항목 가" },
            { href: "#2", text: "항목 나" },
          ]}
        />
      {:else}
        <HeaderGlobalAction
          aria-label="알림"
          isActive={panel}
          aria-expanded={panel}
          aria-controls="panel"
          onclick={() => (panel = !panel)}
          icon={Notification}
        />
        <HeaderGlobalAction aria-label="설정" disabled icon={Settings} />
        <Button kind="ghost" size="default">도움말</Button>
        <MenuButton
          kind="ghost"
          size="lg"
          labelText="운영자"
          intrinsicAlign="end"><MenuItem labelText="계정 설정" /></MenuButton
        >
      {/if}
    </HeaderUtilities>
    {#if mode === "global"}<HeaderPanel
        id="panel"
        expanded={panel}
        aria-label="알림 목록"><span>알림 목록</span></HeaderPanel
      >{/if}
  </Header>
{/if}
