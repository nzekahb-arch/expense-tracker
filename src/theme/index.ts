
import designTokens from "../constants/design-tokens.json";

export const colors = {
  ...designTokens.color,
};

export const spacing = {
  ...designTokens.space,
};

export const radius = {
  ...designTokens.radius,
};

export const typography = {
  family: designTokens.font.family,
  display: {
    fontSize: designTokens.font.display[0],
    lineHeight: designTokens.font.display[1],
    fontWeight: "700" as const,
  },
  h1: {
    fontSize: designTokens.font.h1[0],
    lineHeight: designTokens.font.h1[1],
    fontWeight: "700" as const,
  },
  h2: {
    fontSize: designTokens.font.h2[0],
    lineHeight: designTokens.font.h2[1],
    fontWeight: "600" as const,
  },
  body: {
    fontSize: designTokens.font.body[0],
    lineHeight: designTokens.font.body[1],
    fontWeight: "400" as const,
  },
  bodySm: {
    fontSize: designTokens.font.bodySm[0],
    lineHeight: designTokens.font.bodySm[1],
    fontWeight: "400" as const,
  },
  label: {
    fontSize: designTokens.font.label[0],
    lineHeight: designTokens.font.label[1],
    fontWeight: "600" as const,
  },
  caption: {
    fontSize: designTokens.font.caption[0],
    lineHeight: designTokens.font.caption[1],
    fontWeight: "500" as const,
  },
};

export default designTokens;
