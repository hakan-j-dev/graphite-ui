import { mount } from "svelte";
import "graphite-ui/styles.css";
import App from "./App.svelte";

const target = document.getElementById("app");
if (!target) throw new Error("앱 컨테이너가 없습니다.");
mount(App, { target });
