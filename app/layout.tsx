import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import AppShell from "@/components/layout/app-shell";

export const metadata: Metadata = {
  title: "BioSphere — Immersive Healthcare & Life Sciences Learning Platform",
  description: "Explore Science. Understand Healthcare. Build the Future. Immersive 3D biology, virtual diagnostic laboratories, pharmaceutical sciences, and healthcare product management challenges.",
  keywords: ["Life Sciences", "Microbiology", "Human Anatomy", "PharmaLab", "Clinical Diagnostics", "Clinical Research", "Healthcare Product Management", "BioAI"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-midnight text-softwhite min-h-screen selection:bg-biocyan selection:text-midnight">
        <AuthProvider>
          <AppShell>{children}</AppShell>
        </AuthProvider>
      </body>
    </html>
  );
}
