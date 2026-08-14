import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/home/Hero";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { WhyChooseEqnaa } from "@/components/home/WhyChooseEqnaa";
import { CtaSection } from "@/components/home/CtaSection";
import { ContactSnippet } from "@/components/home/ContactSnippet";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <ServicesPreview />
      <WhyChooseEqnaa />
      <CtaSection />
      <ContactSnippet />
    </>
  );
}
