import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeSwitcher } from "@/components/layout/theme-switcher";
import { GraduationCap, Building2, Users, BarChart3 } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">EduCore</span>
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground">Features</Link>
            <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground">Pricing</Link>
            <ThemeSwitcher />
            <Button asChild variant="outline"><Link href="/login">Sign In</Link></Button>
            <Button asChild><Link href="/register">Get Started</Link></Button>
          </nav>
          <div className="flex items-center gap-2 md:hidden">
            <ThemeSwitcher />
            <Button asChild size="sm"><Link href="/login">Sign In</Link></Button>
          </div>
        </div>
      </header>

      <main>
        <section className="container mx-auto px-4 py-24 text-center">
          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
            One Platform. Every Institution.{" "}
            <span className="text-primary">Complete Educational Management.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            EduCore brings admissions, academics, finance, attendance, and analytics into one powerful multi-tenant platform for schools, colleges, and universities.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg"><Link href="/register">Start Free Trial</Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/login">Sign In</Link></Button>
          </div>
        </section>

        <section id="features" className="container mx-auto px-4 py-16">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Building2, title: "Multi-Tenant", desc: "Manage multiple institutions from a single platform with complete data isolation." },
              { icon: Users, title: "Complete Management", desc: "Students, staff, attendance, results, fees, and more — all in one place." },
              { icon: BarChart3, title: "AI Analytics", desc: "Powerful insights and reporting to drive better educational outcomes." },
            ].map((f) => (
              <div key={f.title} className="rounded-lg border p-6">
                <f.icon className="h-10 w-10 text-primary" />
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} EduCore. One Platform. Every Institution.</p>
        </div>
      </footer>
    </div>
  );
}
