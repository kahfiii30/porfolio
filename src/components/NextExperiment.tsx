import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface NextExperimentProps {
  href: string;
  label: string;
  isId?: boolean;
}

export default function NextExperiment({ href, label, isId = false }: NextExperimentProps) {
  return (
    <div className="mt-20 border-t border-line pt-16">
      <Link 
        href={href} 
        className="group flex flex-col gap-4 w-fit"
      >
        <span className="text-sm font-semibold text-muted group-hover:text-accent transition-colors">
          {isId ? "EKSPERIMEN BERIKUTNYA" : "NEXT EXPERIMENT"}
        </span>
        <div className="flex items-center gap-6">
          <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink group-hover:text-accent transition-colors">
            {label}
          </h3>
          <ArrowRight className="w-8 h-8 text-muted group-hover:text-accent group-hover:translate-x-4 transition-all duration-500" />
        </div>
      </Link>
    </div>
  );
}
