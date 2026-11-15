"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Sidebar from "./sidebar";
import Navbar from "./navbar";
import AuthModal from "@/components/auth/auth-modal";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLandingPage = pathname === "/";

  if (isLandingPage) {
    return (
      <div className="min-h-screen bg-midnight text-softwhite">
        {children}
        <AuthModal />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-midnight text-softwhite flex">
      {/* Fixed Left Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pl-20 md:pl-64 transition-all duration-300">
        <Navbar />
        <main className="flex-1 p-4 lg:p-8 bg-grid-pattern overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Auth Modal Trigger */}
      <AuthModal />
    </div>
  );
}
