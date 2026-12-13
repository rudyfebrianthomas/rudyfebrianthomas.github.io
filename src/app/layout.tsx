import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { LOCALE_KEY } from "@/constants/i18n";
import {
  PREVIEW_IMAGE_ALT,
  PREVIEW_IMAGE_PATH,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/constants/site";
import { THEME_KEY } from "@/constants/theme";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const hydrationScript = `try{var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(t==="light")document.documentElement.classList.remove("dark");else if(t==="dark")document.documentElement.classList.add("dark");var l=localStorage.getItem(${JSON.stringify(LOCALE_KEY)});if(l==="id")document.documentElement.lang="id"}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: PREVIEW_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: PREVIEW_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: PREVIEW_IMAGE_PATH,
        alt: PREVIEW_IMAGE_ALT,
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: hydrationScript,
          }}
        />
      </head>
      <body className="relative flex min-h-full flex-col bg-background font-sans text-body-md text-on-surface transition-colors duration-200 selection:bg-primary selection:text-primary-foreground">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
