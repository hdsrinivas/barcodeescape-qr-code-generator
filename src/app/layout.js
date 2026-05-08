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

export const metadata = {
  title: "BarcodeEscape | QR Code Generator",
  description:
    "BarcodeEscape is a modern QR Code Generator project to create fast, customizable, and downloadable QR codes instantly.",
  keywords: [
    "BarcodeEscape",
    "QR Code Generator",
    "Barcode Generator",
    "Generate QR Code",
    "Next.js QR App",
  ],
  authors: [{ name: "BarcodeEscape" }],
  creator: "BarcodeEscape",
  applicationName: "BarcodeEscape",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        {children}
      </body>
    </html>
  );
}