import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function Page() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Results & Grading</h1>
        <p className="text-muted-foreground">Manage assessments, exams, grades, GPA and report cards.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card key="Assessment entry">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">Assessment entry</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Results & Grading module.</p></CardContent>
        </Card>
        <Card key="Configurable grading scales">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">Configurable grading scales</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Results & Grading module.</p></CardContent>
        </Card>
        <Card key="GPA & CGPA calculation">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">GPA & CGPA calculation</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Results & Grading module.</p></CardContent>
        </Card>
        <Card key="Result approval & publication">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">Result approval & publication</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Results & Grading module.</p></CardContent>
        </Card>
        <Card key="Automated report cards">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <CardTitle className="text-base">Automated report cards</CardTitle>
          </CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Available in the Results & Grading module.</p></CardContent>
        </Card>
      </div>
    </div>
  );
}
