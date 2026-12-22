import "katex/dist/katex.min.css";
import "./globals.css";
import Navbar from "../components/Navbar";
import { LanguageProvider } from "../components/LanguageContext";

// This metadata is what shows up in the browser tab and in Google search
// results — the start of "SEO". Each page can override it.
export const metadata = {
  title: {
    template: "%s | Physimul",
    default: "Physimul — Interactive Physics Simulations",
  },
  description:
    "Free interactive physics simulations for Bangladesh HSC students, covering Physics 1st and 2nd paper topics.",
  metadataBase: new URL("https://ishmamayon.vercel.app/"),
  openGraph: {
    title: "Physimul — Interactive Physics Simulations",
    description:
      "Interactive physics simulations for Bangladesh HSC students. Covers Physics 1st and 2nd paper topics with live Canvas animations and rendered formulas.",
    type: "website",
  },
  robots: "index,follow",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <Navbar />
          <main className="container">{children}</main>
          <footer className="footer">
            <div className="footer-inner">
              <span>Developed by </span>
              <a href="https://ishmamayon.vercel.app/" target="_blank" rel="noopener noreferrer" className="dev-link">
                Ishmam Ayon
                <svg className="external-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            </div>
          </footer>
        </LanguageProvider>
      </body>
    </html>
  );
}
