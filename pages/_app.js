/**
 * Minimal stub so Next can resolve Pages Router entry during build traces.
 * The site uses the App Router (`app/`); this file is not used for routing.
 */
export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />;
}
