import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "ARTHFAEL.ID — PT Arthfael Creative Media | Creative Media & Digital Solution",
  description:
    "PT Arthfael Creative Media — studio kreatif dan solusi digital: animasi, video, konten kreatif, visual ads, serta pengembangan website & aplikasi untuk brand dan institusi.",
  icons: { icon: "/assets/img/favicon.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
