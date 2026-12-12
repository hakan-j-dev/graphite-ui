<script lang="ts">
  import {
    Header,
    HeaderUtilities,
    HeaderGlobalAction,
    HeaderSearch,
    HeaderAction,
  } from "graphite-ui";
  import Notification from "graphite-ui/icons/Notification.js";
  import UserAvatar from "graphite-ui/icons/UserAvatar.js";
  const accountLabel = new URLSearchParams(location.search).has("long")
    ? "여러 개의 조직과 구성원을 관리하는 매우 긴 계정 이름"
    : "내 계정";
</script>

<Header
  platformName="데이터 통합과 계정 권한을 관리하는 제품의 긴 이름"
  persistentHamburgerMenu
  href="#home"
>
  <HeaderUtilities>
    <HeaderSearch
      labelText="전체 검색"
      placeholder="검색어"
      results={[{ href: "#first", text: "검색 결과" }]}
    />
    <HeaderGlobalAction aria-label="알림" icon={Notification} />
    <HeaderAction text={accountLabel} icon={UserAvatar}
      ><a href="#settings">계정 설정</a></HeaderAction
    >
  </HeaderUtilities>
</Header>
