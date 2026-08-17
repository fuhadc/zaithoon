import { Syne, Manrope } from "next/font/google";
import "../globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  title: "Admin · Zaytoon Dental",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${syne.variable} ${manrope.variable}`}
      style={{ colorScheme: "dark" }}
    >
      <body className="admin-shell min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
