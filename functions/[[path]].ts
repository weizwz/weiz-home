
import { RouterContextProvider } from "react-router";
import { createPagesFunctionHandler } from "@react-router/cloudflare";
import * as build from "../build/server/index.js";

export const onRequest = createPagesFunctionHandler({
  build,
  getLoadContext: () => new RouterContextProvider(),
});
