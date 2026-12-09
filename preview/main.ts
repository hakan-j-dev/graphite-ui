import { mount } from "svelte";
import App from "./App.svelte";

const target = document.getElementById("preview");
if (target) mount(App, { target });
