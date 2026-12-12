import { EmailLink } from "@/components/layout/EmailLink";
import type { Metadata } from "next";
import "@/styles/globals.css";
import { Header } from "@/components/layout/Header";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  keywords: [
    "Dhiman Seal",
    "Software Engineer",
    "Open Source",
    "Entrepreneur",
    "Full Stack Developer",
    "Flutter",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Dhiman Seal" }],
  creator: "Dhiman Seal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{let t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.style.colorScheme=t}catch{}`,
          }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <footer className="measure colophon">
          <p>© {new Date().getFullYear()} Dhiman Seal. All rights reserved.</p>
          <EmailLink variant="address" />
          <a href="#main-content">Back to top ↑</a>
        </footer>
      </body>
    </html>
  );
}
