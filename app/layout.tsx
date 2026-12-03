import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { profile } from "@/lib/portfolio";
import "./globals.scss";
export const metadata: Metadata = {
  title: {
    default: `${profile.name} — ${profile.title}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.intro,
  openGraph: {
    title: `${profile.name} — ${profile.title}`,
    description: profile.intro,
    type: "website",
    locale: "fr_FR",
  },
};
const themeInit = `(()=>{let t;try{t=localStorage.getItem('portfolio-theme')}catch{};document.documentElement.dataset.theme=t==='light'||t==='dark'?t:(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')})()`;
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <a className="skipLink" href="#main">
          Aller au contenu
        </a>
        <Header />
        <main id="main" className="shell main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}