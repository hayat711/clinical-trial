import Link from "next/link";
import { Microscope, Shield } from "lucide-react";
import Navigation from "./Navigation";

export default function Header() {
  return (
    <header className="relative z-10 p-6 border-b border-gray-800/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-4 hover:opacity-80 transition-opacity"
        >
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/25">
              <Microscope className="w-6 h-6 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">
              Clinical Trial Matcher
            </h1>
            <p className="text-sm text-gray-400">Privacy-First Medical AI</p>
          </div>
        </Link>

        <Navigation />

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/20 border border-emerald-500/30 rounded-full">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span className="text-emerald-400 text-sm font-medium">
              zkML Secured
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
