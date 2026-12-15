import { IconArrowUpRight } from '@tabler/icons-react';
import { REVIEWS, STUDIO_INFO } from '@/lib/barber-data';
import { Container } from '@/components/container';

export function GalleryReviewsSection() {
  return (
    <section
      id="galeria"
      className="border-b border-outline-subtle bg-surface py-14 lg:py-20"
    >
      <Container>
        <div className="flex flex-col gap-14 px-6 lg:px-8">
          {/* Lookbook */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="text-[11px] leading-4 font-semibold text-on-surface-muted uppercase">
                  Lookbook
                </span>
                <h2 className="font-display text-[26px] leading-8 font-extrabold text-on-surface uppercase lg:text-[32px] lg:leading-[38px]">
                  Galería de Cortes
                </h2>
              </div>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-on-surface transition-colors duration-150 hover:text-on-surface-muted"
              >
                Seguir en {STUDIO_INFO.instagramHandle}
                <IconArrowUpRight className="size-4" stroke={1.5} />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
              <div className="aspect-[3/4] overflow-hidden rounded-md border border-outline-subtle bg-surface-subtle md:col-span-5">
                <img
                  src="/images/gallery-1.jpg"
                  alt="Corte taper fade clásico"
                  className="h-full w-full object-cover grayscale transition-all duration-300 hover:grayscale-0"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-7">
                <div className="aspect-[16/9] overflow-hidden rounded-md border border-outline-subtle bg-surface-subtle sm:col-span-2">
                  <img
                    src="/images/gallery-2.jpg"
                    alt="Ritual de barba y navaja"
                    className="h-full w-full object-cover grayscale transition-all duration-300 hover:grayscale-0"
                  />
                </div>

                <div className="aspect-square overflow-hidden rounded-md border border-outline-subtle bg-surface-subtle">
                  <img
                    src="/images/gallery-3.jpg"
                    alt="French crop texturizado"
                    className="h-full w-full object-cover grayscale transition-all duration-300 hover:grayscale-0"
                  />
                </div>

                <div className="aspect-square overflow-hidden rounded-md border border-outline-subtle bg-surface-subtle">
                  <img
                    src="/images/gallery-4.jpg"
                    alt="Corte de precisión a tijera"
                    className="h-full w-full object-cover grayscale transition-all duration-300 hover:grayscale-0"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Reseñas */}
          <div className="flex flex-col gap-6 border-t border-outline-subtle pt-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-display text-[20px] leading-7 font-bold text-on-surface uppercase lg:text-[22px]">
                Lo que dicen nuestros clientes
              </h3>
              <span className="text-[14px] font-semibold text-on-surface tabular-nums">
                {STUDIO_INFO.googleRating} ★ en Google ·{' '}
                {STUDIO_INFO.googleReviewsCount} reseñas
              </span>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-3">
              {REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between gap-4 rounded-md border border-outline-subtle bg-surface-subtle p-6"
                >
                  <p className="text-sm leading-[21px] text-pretty text-on-surface">
                    “{review.comment}”
                  </p>
                  <span className="text-[11px] leading-4 font-semibold text-on-surface-muted uppercase tabular-nums">
                    {review.author} · {review.rating} ★
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
