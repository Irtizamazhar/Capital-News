import { Header } from "./Header";
import { Footer } from "./Footer";

export function PageShell({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
