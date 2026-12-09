import { render } from "svelte/server";
import { Button, Modal, HeaderUtilities } from "graphite-ui";
import DirectButton from "graphite-ui/Button.svelte";
import GroupedButton from "graphite-ui/button/Button.svelte";
import DirectModal from "graphite-ui/Modal.svelte";
import HeaderUtilitiesSurface from "graphite-ui/ui-shell/HeaderUtilities.svelte";
import GroupedHeaderUtilitiesSurface from "graphite-ui/ui-shell/HeaderUtilitiesSurface.svelte";
import App from "./App.svelte";

if (
  Button !== DirectButton ||
  Button !== GroupedButton ||
  Modal !== DirectModal
)
  throw new Error("공개 import 경로가 같은 컴포넌트로 연결되지 않습니다.");
if (
  HeaderUtilitiesSurface !== GroupedHeaderUtilitiesSurface ||
  Object.is(HeaderUtilities, HeaderUtilitiesSurface)
)
  throw new Error("앱 셸의 공개 컴포넌트와 내부 표면 연결이 다릅니다.");
const { body } = render(App);
if (!body.includes("독립 Svelte 앱") || !body.includes("이름"))
  throw new Error("패키지의 서버 렌더링에 실패했습니다.");
console.log("독립 Svelte SSR 확인 완료");
