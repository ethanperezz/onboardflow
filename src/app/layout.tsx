import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OnboardFlow - Client Onboarding Automation",
  description: "Streamline your client onboarding process with automated workflows",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}