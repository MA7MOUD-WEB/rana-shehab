"use client";

import Navbar from "./Navbar";
import RightSidebar from "./RightSidebar";

/**
 * MainLayout wraps all app pages with:
 * - Left navbar (desktop) / bottom tabs (mobile)
 * - Center content area
 * - Right sidebar (desktop only)
 */
export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Main content area */}
      <div className="lg:ml-64 xl:mr-80">
        {/* Mobile top spacing */}
        <div className="lg:hidden h-14" />

        {/* Center column */}
        <main className="max-w-2xl mx-auto px-4 py-6 pb-24 lg:pb-6">
          {children}
        </main>

        {/* Mobile bottom spacing */}
        <div className="lg:hidden h-16" />
      </div>

      {/* Right sidebar — desktop only */}
      <RightSidebar />
    </div>
  );
}
