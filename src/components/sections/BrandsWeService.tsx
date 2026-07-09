import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { brandLogos } from "@/components/ui/BrandLogos";
import { brands } from "@/lib/site-config";

export default function BrandsWeService() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Multi-Brand Expertise"
          title="Brands We Service"
          description="Our mechanics are trained and equipped to work on all major car brands driven across Ranchi and Jharkhand."
        />

        <ul className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {brands.map((brand) => {
            const Logo = brandLogos[brand];
            return (
              <li
                key={brand}
                className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-ink-100 bg-ink-100/40 px-4 py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold-200 hover:bg-white hover:shadow-md"
              >
                {Logo ? <Logo className="h-10 w-10 rounded-full shadow-sm" /> : null}
                <span className="font-heading text-sm font-semibold text-ink-900">
                  {brand}
                </span>
              </li>
            );
          })}
        </ul>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-ink-400">
          All brand names and logos are trademarks of their respective owners
          and are shown only to indicate the vehicles we are equipped to
          service. {`Kamal Automobile Workshop`} is an independent garage and
          is not an authorised dealer or representative of these
          manufacturers.
        </p>
      </Container>
    </section>
  );
}
