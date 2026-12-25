"use strict";

import page from "./index.html";
import css from "./css/style.css";

const next = new DOMParser().parseFromString(page, "text/html");

document.replaceChild(
  document.adoptNode(next.documentElement),
  document.documentElement
);

const style = document.createElement("style");
style.textContent = css;
document.head.appendChild(style);

import("./js/app.js");
