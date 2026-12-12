import React from "react";
import { createRoot } from "react-dom/client";
import {
  Header,
  HeaderName,
  HeaderGlobalAction,
  HeaderGlobalBar,
  Theme,
  Button,
  MenuButton,
  MenuItem,
  HeaderNavigation,
  HeaderMenu,
  HeaderMenuItem,
  HeaderPanel,
  HeaderMenuButton,
} from "@carbon/react";
import { Notification, Settings, Add, Search } from "@carbon/icons-react";
const params = new URLSearchParams(location.search);
const mode = params.get("mode");
function Shell() {
  const [menu, setMenu] = React.useState(false);
  const [panel, setPanel] = React.useState(false);
  const nav = mode === "nav" || mode === "default";
  return (
    <Theme theme={params.get("theme")}>
      <Header aria-label="제품">
        {nav && (
          <HeaderMenuButton
            aria-label="탐색"
            isCollapsible
            isActive={menu}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          />
        )}
        <HeaderName href="#home" prefix="">
          제품
        </HeaderName>
        {nav && (
          <HeaderNavigation aria-label="메인">
            <HeaderMenuItem
              href="#first"
              {...(mode === "nav"
                ? { "aria-current": "page" }
                : { isCurrentPage: true })}
            >
              일정
            </HeaderMenuItem>
            <HeaderMenuItem href="#second">회원</HeaderMenuItem>
            <HeaderMenu menuLinkName="관리" aria-label="관리">
              <HeaderMenuItem href="#user">계정</HeaderMenuItem>
              <HeaderMenuItem href="#group">그룹</HeaderMenuItem>
            </HeaderMenu>
          </HeaderNavigation>
        )}
        <HeaderGlobalBar>
          {mode === "search" ? (
            <HeaderGlobalAction aria-label="Search">
              <Search size={20} />
            </HeaderGlobalAction>
          ) : nav ? (
            <Button kind="ghost" size="lg" renderIcon={Add}>
              추가
            </Button>
          ) : (
            <>
              <HeaderGlobalAction
                aria-label="알림"
                isActive={panel}
                aria-expanded={panel}
                aria-controls="panel"
                onClick={() => setPanel(!panel)}
              >
                <Notification size={20} />
              </HeaderGlobalAction>
              <HeaderGlobalAction aria-label="설정" disabled>
                <Settings size={20} />
              </HeaderGlobalAction>
              <Button kind="ghost" size="lg">
                도움말
              </Button>
              <MenuButton label="운영자" kind="ghost" size="lg">
                <MenuItem label="계정 설정" />
              </MenuButton>
            </>
          )}
        </HeaderGlobalBar>
        {!nav && (
          <HeaderPanel id="panel" expanded={panel} aria-label="알림 목록">
            <span>알림 목록</span>
          </HeaderPanel>
        )}
      </Header>
    </Theme>
  );
}
createRoot(document.querySelector("main")).render(<Shell />);
