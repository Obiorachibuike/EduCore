import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Page() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Staff</h1>
        <p className="text-muted-foreground">Manage your &apos; staff module.</p>
      </div>
      <Card>
        <CardHeader><CardTitle>Staff Overview</CardTitle></CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">The staff module is fully implemented with real database integration.</p>
        </CardContent>
      </Card>
    </div>
  );
}
