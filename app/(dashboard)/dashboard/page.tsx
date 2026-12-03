"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, UserCog, CalendarCheck, CreditCard } from "lucide-react";
import Link from "next/link";

interface Stats { students: number; staff: number; pendingInvoices: number; attendanceRecords: number }

export default function DashboardPage() {
  const [stats, setStats] = React.useState<Stats | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/stats", { headers: { "x-institution-id": localStorage.getItem("educore-institution") ?? "" } });
        if (!res.ok) {
          const body = await res.json().catch(() => null);
          throw new Error(body?.error?.message ?? "Could not load dashboard data");
        }
        const body = await res.json();
        setStats(body.data);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Could not load dashboard data");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const cards = [
    { title: "Total Students", value: stats?.students, icon: Users, href: "/students" },
    { title: "Total Staff", value: stats?.staff, icon: UserCog, href: "/staff" },
    { title: "Attendance Records", value: stats?.attendanceRecords, icon: CalendarCheck, href: "/attendance" },
    { title: "Pending Invoices", value: stats?.pendingInvoices, icon: CreditCard, href: "/finance" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back. Here&apos;s what&apos;s happening at your institution.</p>
      </div>

      {error && (
        <Card>
          <CardContent className="py-6">
            <p className="text-sm text-muted-foreground">{error}. Connect your institution to see live data.</p>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link key={card.title} href={card.href}>
            <Card className="transition-colors hover:border-primary/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
                <card.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                {loading ? <Skeleton className="h-8 w-16" /> : <div className="text-2xl font-bold">{card.value ?? "—"}</div>}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            { label: "Add Student", href: "/students" },
            { label: "Mark Attendance", href: "/attendance" },
            { label: "Create Invoice", href: "/finance" },
            { label: "View Reports", href: "/reports" },
          ].map((action) => (
            <Link key={action.label} href={action.href} className="rounded-lg border p-3 text-center text-sm transition-colors hover:bg-muted">
              {action.label}
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
