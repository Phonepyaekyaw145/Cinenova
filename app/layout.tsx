import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { createClient } from "@/lib/supabase/server";

const marquee = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marquee",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MovieHub",
  description: "A sample movie showcase built with Next.js and Supabase.",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let isAdmin = false;
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("is_admin")
      .eq("id", user.id)
      .single();
    isAdmin = profile?.is_admin ?? false;
  }

  return (
    <html lang="en">
      <body className={`${marquee.variable} ${body.variable} antialiased`}>
        <Navbar userEmail={user?.email ?? null} isAdmin={isAdmin} />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
