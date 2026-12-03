import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserCog, CalendarCheck, CreditCard, TrendingUp, BookOpen } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const stats = [
  { title: "Total Students", value: "1,234", icon: Users, change: "+12%" },
  { title: "Total Staff", value: "89", icon: UserCog, change: "+3%" },
  { title: "Attendance Today", value: "94.2%", icon: CalendarCheck, change: "+2.1%" },
  { title: "Revenue", value: formatCurrency(2450000), icon: CreditCard, change: "+18%" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back. Here&apos;s what&apos;s happening at your institution.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground"><span className="text-emerald-600">{stat.change}</span> from last month</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Recent Activity</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { text: "New student enrolled: John Doe", time: "2 hours ago" },
                { text: "Fee payment received: ₦45,000", time: "4 hours ago" },
                { text: "Exam results published: Mathematics", time: "1 day ago" },
                { text: "Staff meeting scheduled", time: "2 days ago" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
                  <p className="text-sm">{item.text}</p>
                  <span className="text-xs text-muted-foreground">{item.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-2 gap-2">
            {["Add Student", "Mark Attendance", "Create Invoice", "View Reports"].map((action) => (
              <button key={action} className="rounded-lg border p-3 text-sm hover:bg-muted">{action}</button>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
