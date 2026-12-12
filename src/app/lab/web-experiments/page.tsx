import { getDictionary } from "@/utils/dictionary";
import AnimatedText, { FadeIn } from "@/components/AnimatedText";
import NextExperiment from "@/components/NextExperiment";
import { cookies } from "next/headers";

export const metadata = {
  title: "Web Experiments — The Lab",
};

export default async function WebExperimentsPage() {
  const dictionary = await getDictionary();
  const data = dictionary.labPages.webExperiments;
  const cookieStore = await cookies();
  const isId = cookieStore.get("NEXT_LOCALE")?.value === "id";

  return (
    <div className="max-w-4xl mx-auto">
      <AnimatedText 
        text={data.title} 
        as="h1"
        className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight mb-12"
      />
      
      <FadeIn delay={0.2}>
        <p className="text-xl md:text-2xl text-muted leading-relaxed max-w-2xl font-medium mb-16 border-l border-accent pl-6">
          {data.subtitle}
        </p>
      </FadeIn>

      <div className="flex flex-col gap-16">
        <FadeIn delay={0.3}>
          <h2 className="text-sm font-semibold text-accent mb-8 uppercase">{data.section1Title}</h2>
          <p className="text-lg md:text-xl text-ink leading-relaxed whitespace-pre-line">
            {data.section1Text}
          </p>
        </FadeIn>

        <FadeIn delay={0.4}>
          <h2 className="text-sm font-semibold text-accent mb-12 uppercase">{data.section2Title}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.tools.map((tool: any) => (
              <div key={tool.name} className="p-8 border border-line rounded-2xl flex flex-col gap-3 hover:border-accent hover:bg-soft transition-colors">
                <h3 className="text-2xl font-bold tracking-tight">{tool.name}</h3>
                <p className="text-muted leading-relaxed">{tool.use}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      <NextExperiment href="/lab/ai-automation" label={data.next} isId={isId} />
    </div>
  );
}
