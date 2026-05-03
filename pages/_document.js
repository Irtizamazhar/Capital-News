import { Html, Head, Main, NextScript } from "next/document";

/** Minimal Pages Router document — App Router (`app/layout`) owns real HTML. */
export default function Document() {
  return (
    <Html>
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
