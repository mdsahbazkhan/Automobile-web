import Container from "@/components/ui/Container";

export default function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="bg-ink-950 py-16 sm:py-20">
      <Container className="max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-red-400">
          {eyebrow}
        </p>
        <h1 className="mt-4 font-heading text-4xl font-extrabold text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-ink-200 sm:text-lg">
          {description}
        </p>
      </Container>
    </section>
  );
}
