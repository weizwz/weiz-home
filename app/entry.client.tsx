import { HydratedRouter } from "react-router/dom";
import { startTransition, StrictMode, useState } from "react";
import { hydrateRoot } from "react-dom/client";
import { StyleProvider, createCache } from "@ant-design/cssinjs";

function Client() {
  const [cache] = useState(() => createCache());
  return (
    <StyleProvider cache={cache}>
      <HydratedRouter />
    </StyleProvider>
  );
}

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <Client />
    </StrictMode>
  );
});
