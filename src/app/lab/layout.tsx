import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cookies } from "next/headers";

export default async function LabLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const isId = cookieStore.get("NEXT_LOCALE")?.value === "id";

  return (
    <div className="min-h-screen bg-paper text-ink selection:bg-accent selection:text-paper pb-32">
      <header className="px-6 pt-8 md:px-12">
        <div className="container mx-auto">
          <Link 
            href="/#lab" 
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-accent transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            {isId ? "KEMBALI KE THE LAB" : "BACK TO THE LAB"}
          </Link>
        </div>
      </header>
      <div className="container mx-auto px-6 md:px-12 pt-12">
        {children}
      </div>
    </div>
  );
}
