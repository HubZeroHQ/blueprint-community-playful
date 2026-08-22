import "./globals.css";

import { Fraunces, Nunito } from "next/font/google";

import { metadata } from "@/config/metadata";
import { site } from "@/config/site";
import { AppProvider } from "@/providers/AppProvider";
import { JsonLd } from "@/components/shared/JsonLd";
import { SkipLink } from "@/components/shared/SkipLink";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { commonryOrganizationJsonLd, websiteJsonLd } from "@/seo/schema";

/**
 * Commonry's Typography Language.
 *
 * Fraunces carries the display voice - a soft, slightly wonky serif that reads
 * as characterful and intelligent rather than childish. Nunito handles
 * everything else: rounded terminals, warm weights, and completely
 * unambiguous at small sizes, which matters on a site made of listings.
 */
const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["SOFT", "WONK"],
});

const nunito = Nunito({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-nunito",
});

export { metadata };

export const viewport = {
  themeColor: site.themeColor,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={site.locale} className={`${fraunces.variable} ${nunito.variable}`}>
      <head>
        <JsonLd data={[commonryOrganizationJsonLd(), websiteJsonLd()]} />
      </head>
      <body>
        <SkipLink />

        <AppProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </AppProvider>
      </body>
    </html>
  );
}
