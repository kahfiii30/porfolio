export default function Footer({ currentLocale = "en" }: { currentLocale?: string }) {
  const isId = currentLocale === "id";

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1080px] flex-col justify-between gap-2 px-6 py-8 text-sm text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} Abdul Azis Al Kahfi</p>
        <p>{isId ? "Samarinda, Kalimantan Timur" : "Samarinda, East Kalimantan"}</p>
      </div>
    </footer>
  );
}
