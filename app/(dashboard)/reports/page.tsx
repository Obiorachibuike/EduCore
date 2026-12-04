import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function Page() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reports & Analytics</h1>
        <p className="text-muted-foreground">Institutional reports, exports and AI-powered insights.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card key="Academic reports">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">Academic reports</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Reports & Analytics module.</p></CardContent>
        </Card>
        <Card key="Financial reports">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">Financial reports</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Reports & Analytics module.</p></CardContent>
        </Card>
        <Card key="Attendance analytics">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">Attendance analytics</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Reports & Analytics module.</p></CardContent>
        </Card>
        <Card key="Data exports">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">Data exports</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Reports & Analytics module.</p></CardContent>
        </Card>
      </div>
    </div>
  );
}
