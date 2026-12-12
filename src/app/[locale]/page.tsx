import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/Hero/Hero";
import Cases from "@/components/Cases/Cases";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main>
      <Hero />
      <Cases />
    </main>
  );
}
