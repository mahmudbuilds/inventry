"use client";

import { ArrowLeftIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.png";

interface AuthLayoutProps {
  children: React.ReactNode;
  maxWidthClass?: string;
}

export function AuthLayout({
  children,
  maxWidthClass = "max-w-md",
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen relative overflow-hidden bg-[#FDF9FA] text-[#1B2021] font-sans selection:bg-[#89023E] selection:text-white flex flex-col justify-between p-5 sm:p-8 lg:p-10">
      {/* Top Header */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between z-10">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex size-9 items-center justify-center rounded-xl bg-white border border-[#EDE1E4] shadow-2xs p-1.5 transition-transform group-hover:scale-105">
            <Image
              src={logo}
              alt="Inventry Logo"
              width={24}
              height={24}
              className="h-5 w-5 object-contain"
            />
          </div>
          <span className="font-heading text-lg font-bold tracking-tight text-[#1B2021]">
            Inventry
          </span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B505E] hover:text-[#1B2021] transition-colors py-2 px-3.5 rounded-full border border-transparent hover:border-[#EDE1E4] hover:bg-white"
        >
          <ArrowLeftIcon className="size-3.5" />
          <span>Back to website</span>
        </Link>
      </header>

      {/* Main Form Area */}
      <main className="my-auto py-8 w-full z-10 flex flex-col items-center">
        <div className={`w-full ${maxWidthClass}`}>{children}</div>
      </main>

      {/* Minimal Footer */}
      <footer className="w-full max-w-5xl mx-auto pt-6 border-t border-[#EDE1E4] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#686D7A] z-10">
        <p>
          &copy; {new Date().getFullYear()} Inventry Inc. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <Link href="/" className="hover:text-[#1B2021] transition-colors">
            Home
          </Link>
          <span>&middot;</span>
          <Link
            href="/login"
            className="hover:text-[#1B2021] transition-colors"
          >
            Sign In
          </Link>
          <span>&middot;</span>
          <Link
            href="/signup"
            className="hover:text-[#1B2021] transition-colors"
          >
            Create Account
          </Link>
        </div>
      </footer>
    </div>
  );
}
