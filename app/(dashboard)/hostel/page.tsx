import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function Page() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Hostel</h1>
        <p className="text-muted-foreground">Accommodation allocation and occupancy management.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card key="Room allocation">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">Room allocation</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Hostel module.</p></CardContent>
        </Card>
        <Card key="Occupancy tracking">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">Occupancy tracking</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Hostel module.</p></CardContent>
        </Card>
        <Card key="Hostel fees">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">Hostel fees</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Hostel module.</p></CardContent>
        </Card>
        <Card key="Maintenance requests">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">Maintenance requests</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Hostel module.</p></CardContent>
        </Card>
      </div>
    </div>
  );
}
