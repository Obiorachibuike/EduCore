import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function Page() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Super Admin</h1>
        <p className="text-muted-foreground">Platform-wide institution and subscription management.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card key="All institutions">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">All institutions</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Super Admin module.</p></CardContent>
        </Card>
        <Card key="Subscription management">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">Subscription management</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Super Admin module.</p></CardContent>
        </Card>
        <Card key="Platform analytics">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">Platform analytics</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Super Admin module.</p></CardContent>
        </Card>
        <Card key="Audit logs">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">Audit logs</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Super Admin module.</p></CardContent>
        </Card>
      </div>
    </div>
  );
}
