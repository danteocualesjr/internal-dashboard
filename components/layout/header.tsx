"use client";

import { Moon, Sun, Bell, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-30 w-full">
      <div className="glass border-b border-slate-200/50 dark:border-slate-800">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center space-x-4 flex-1">
            <div className="relative w-full max-w-md group">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400 transition-colors group-focus-within:text-emerald-500" />
              <Input
                type="search"
                placeholder="Search students, courses..."
                className="pl-11 h-11 bg-slate-100/50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
              <kbd className="absolute right-3 top-1/2 transform -translate-y-1/2 hidden md:inline-flex h-6 select-none items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-2 font-mono text-[10px] font-medium text-slate-500">
                ⌘K
              </kbd>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* AI Assistant Badge */}
            <div className="hidden md:flex items-center space-x-2 mr-2 px-3 py-1.5 bg-gradient-to-r from-violet-500/10 to-purple-500/10 dark:from-violet-500/20 dark:to-purple-500/20 rounded-full border border-violet-200 dark:border-violet-800">
              <Sparkles className="h-3.5 w-3.5 text-violet-500" />
              <span className="text-xs font-medium text-violet-600 dark:text-violet-400">AI Ready</span>
            </div>

            <Button 
              variant="ghost" 
              size="icon" 
              className="relative rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Bell className="h-5 w-5 text-slate-600 dark:text-slate-400" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-gradient-to-r from-red-500 to-orange-500 rounded-full animate-pulse"></span>
            </Button>

            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Sun className="h-5 w-5 rotate-0 scale-100 transition-all text-amber-500 dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all text-slate-400 dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
              </Button>
            )}

            <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>

            <div className="flex items-center space-x-3 pl-2">
              <div className="relative">
                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <span className="text-white text-sm font-semibold">A</span>
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900"></div>
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">Admin</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Super Admin</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
