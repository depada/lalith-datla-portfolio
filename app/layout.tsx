import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Manrope, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/portfolio/Navbar";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lalith Datla | Cloud Engineer & DevOps Engineer",
  description:
    "Portfolio website for Lalith Datla, a Cloud Engineer and DevOps Engineer focused on AWS, Azure, Terraform, CI/CD automation, cloud security, monitoring, and production support.",
  keywords: [
    "Lalith Datla",
    "Cloud Engineer",
    "DevOps Engineer",
    "AWS",
    "Azure",
    "Terraform",
    "CI/CD",
    "Cloud Security",
    "Observability",
  ],
  authors: [{ name: "Lalith Datla" }],
  openGraph: {
    title: "Lalith Datla | Cloud Engineer & DevOps Engineer",
    description:
      "Secure, automated, and reliable cloud infrastructure for recruiters and engineering teams.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lalith Datla | Cloud Engineer & DevOps Engineer",
    description:
      "AWS, Azure, Terraform, CI/CD, observability, and production support.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="overflow-x-hidden">
        <Navbar />
        <main className="overflow-x-hidden">{children}</main>
      </body>
    </html>
  );
}
