"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GraduationCap, LayoutDashboard, Users, UserCog, CalendarCheck, FileText, CreditCard,
  BookOpen, BedDouble, Bus, Laptop, Wallet, BarChart3, Settings, Shield, Menu, X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeSwitcher } from "./theme-switcher";
import { MusicPlayer } from "./music-player";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Students", href: "/students", icon: Users },
  { name: "Staff", href: "/staff", icon: UserCog },
  { name: "Attendance", href: "/attendance", icon: CalendarCheck },
  { name: "Results", href: "/results", icon: FileText },
  { name: "Finance", href: "/finance", icon: CreditCard },
  { name: "Library", href: "/library", icon: BookOpen },
  { name: "Hostel", href: "/hostel", icon: BedDouble },
  { name: "Transport", href: "/transport", icon: Bus },
  { name: "LMS", href: "/lms", icon: Laptop },
  { name: "Payroll", href: "/payroll", icon: Wallet },
  { name: "Reports", href: "/reports", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Button variant="ghost" size="icon" className="fixed left-4 top-3 z-50 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 transform border-r bg-background transition-transform duration-200 lg:translate-x-0",
        open ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex h-full flex-col">
          <div className="flex h-16 items-center gap-2 border-b px-6">
            <GraduationCap className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">EduCore</span>
          </div>
          <nav className="flex-1 space-y-1 overflow-y-auto p-4">
            {navigation.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
          <div className="border-t p-4">
            <div className="flex items-center justify-between">
              <ThemeSwitcher />
              <MusicPlayer />
            </div>
          </div>
        </div>
      </aside>

      {open && <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setOpen(false)} />}
    </>
  );
}
