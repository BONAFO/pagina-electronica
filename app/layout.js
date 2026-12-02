
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE = {
  name: "ELECTRO TEC",
  title: "ELECTRO TEC | Electrónica y Componentes",
  description:
    "Componentes electrónicos, herramientas e instrumental para proyectos de electrónica. Descubrí productos y soluciones para tus proyectos tecnológicos.",
  url: "https://pagina-electronica.vercel.app/",
  locale: "es_AR",
  image: "/icon.svg",
};

export const metadata = {
  metadataBase: new URL(SITE.url),

  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },

  description: SITE.description,

  applicationName: SITE.name,

  keywords: [
    "ELECTRO TEC",
    "Electrónica",
    "Componentes electrónicos",
    "Herramientas electrónicas",
    "Instrumental electrónico",
    "Fuentes de alimentación",
    "Arduino",
    "Proyectos electrónicos",
    "Tecnología",
  ],

  authors: [{ name: "Bonafo" }],
  creator: "Bonafo",
  publisher: SITE.name,

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [
      {
        url: SITE.image,
        alt: "Logo de ELECTRO TEC",
      },
    ],
  },

  twitter: {
    card: "summary",
    title: SITE.title,
    description: SITE.description,
    images: [SITE.image],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({ children }) {
  return (  
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
