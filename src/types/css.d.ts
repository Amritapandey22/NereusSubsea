import "react";

// Lets components set CSS custom properties inline, e.g. style={{ "--i": "0" }}.
declare module "react" {
  interface CSSProperties {
    [property: `--${string}`]: string | number | undefined;
  }
}
