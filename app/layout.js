import "katex/dist/katex.min.css";
import "./globals.css";
import Navbar from "../components/Navbar";
import { LanguageProvider } from "../components/LanguageContext";

// This metadata is what shows up in the browser tab and in Google search
// results — the start of "SEO". Each page can override it.
export const metadata = {
  title: {
    template: "%s | PhysicsLab BD",
    default: "PhysicsLab BD — Interactive HSC Physics Simulations",
  },
  description:
    "Free interactive physics simulations for Bangladesh HSC students, covering Physics 1st and 2nd paper topics.",
  metadataBase: new URL("https://ishmamayon.vercel.app/"),
  openGraph: {
    title: "PhysicsLab BD — Interactive HSC Physics Simulations",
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
              <span>Developed by Ishmam Ayon</span>
              <a href="https://ishmamayon.vercel.app/" target="_blank" rel="noopener noreferrer">
                ishmamayon.vercel.app
              </a>
            </div>
          </footer>
        </LanguageProvider>
      </body>
    </html>
  );
}
