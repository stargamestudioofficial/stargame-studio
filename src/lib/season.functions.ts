import { createServerFn } from "@tanstack/react-start";

// Secret backend date switch (NOT rendered as a countdown on the frontend).
// Automatically flips from the winter icon to the 2027 sparkles icon on New Year's 2027 (AST, UTC-4).
const NEW_YEAR_2027_EPOCH_MS = Date.parse("2027-01-01T00:00:00-04:00");
const WINTER_ICON_SRC = "/site-assets/img/icon-winter.webp";
const SPARKLES_ICON_SRC = "/site-assets/img/icon-sparkles-2027.webp";

export const getActiveStudioIcon = createServerFn({ method: "GET" }).handler(async () => {
  const isNewYear2027 = Date.now() >= NEW_YEAR_2027_EPOCH_MS;
  return {
    iconSrc: isNewYear2027 ? SPARKLES_ICON_SRC : WINTER_ICON_SRC,
  };
});
