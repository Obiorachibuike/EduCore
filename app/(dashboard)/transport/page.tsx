import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function Page() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Transport</h1>
        <p className="text-muted-foreground">Routes, vehicles and student transport allocation.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card key="Route management">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">Route management</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Transport module.</p></CardContent>
        </Card>
        <Card key="Vehicle tracking">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">Vehicle tracking</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Transport module.</p></CardContent>
        </Card>
        <Card key="Student allocation">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">Student allocation</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Transport module.</p></CardContent>
        </Card>
        <Card key="Driver records">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">Driver records</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Transport module.</p></CardContent>
        </Card>
      </div>
    </div>
  );
}
