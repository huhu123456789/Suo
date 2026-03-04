import { createHashRouter } from "react-router";
import { Root } from "./components/Root";
import { ManualLock } from "./components/ManualLock";
import { ScheduledLock } from "./components/ScheduledLock";
import { Settings } from "./components/Settings";
import { Statistics } from "./components/Statistics";
import { Whitelist } from "./components/Whitelist";
import { Permission } from "./components/Permission";
import { About } from "./components/About";
import { Locked } from "./components/Locked";

export const router = createHashRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: ManualLock },
      { path: "scheduled", Component: ScheduledLock },
      { path: "settings", Component: Settings },
    ],
  },
  {
    path: "/locked",
    Component: Locked,
  },
  {
    path: "/settings/statistics",
    Component: Statistics,
  },
  {
    path: "/settings/whitelist",
    Component: Whitelist,
  },
  {
    path: "/settings/permission",
    Component: Permission,
  },
  {
    path: "/settings/about",
    Component: About,
  },
]);