import { STUDIO_INFO } from '@/lib/barber-data';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Container } from '@/components/container';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="border-b border-outline-subtle bg-surface py-12 lg:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Columna Izquierda */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <span className="text-[11px] leading-4 font-semibold text-on-surface-muted uppercase">
              {STUDIO_INFO.district}
            </span>

            <h1 className="font-display text-[30px] leading-[36px] font-extrabold text-balance text-on-surface uppercase lg:text-[44px] lg:leading-[50px]">
              PRECISIÓN CLÁSICA, ESTILO CONTEMPORÁNEO.
            </h1>

            <p className="max-w-prose text-base leading-6 text-pretty text-on-surface-muted">
              Cortes a medida con técnica de tijera sobre peine, arreglo de
              barba a navaja y nuestro ritual tradicional de toalla caliente en
              un entorno sobrio y sin prisas.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#reservar"
                className={cn(
                  buttonVariants({ variant: 'default' }),
                  'h-11 bg-primary px-6 text-[14px] font-semibold text-primary-foreground transition-all duration-150 hover:-translate-y-0.5 hover:bg-primary-solid hover:shadow-md'
                )}
              >
                Agendar cita ahora
              </a>

              <a
                href="#servicios"
                className={cn(
                  buttonVariants({ variant: 'outline' }),
                  'h-11 border-[1.5px] border-on-surface bg-transparent px-6 text-[14px] font-semibold text-on-surface transition-colors duration-150 hover:bg-surface-subtle'
                )}
              >
                Ver servicios y precios
              </a>
            </div>

            <div className="border-t border-outline-subtle pt-4">
              <span className="text-xs leading-[18px] text-on-surface-muted tabular-nums">
                {STUDIO_INFO.googleRating} ★ en Google (
                {STUDIO_INFO.googleReviewsCount}+ reseñas) · Atención previa
                cita
              </span>
            </div>
          </div>

          {/* Columna Derecha */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-md border border-outline-subtle bg-surface-subtle">
              <img
                src="/hero-barber.png"
                alt="Barbero trabajando en el interior de French Barber Studio"
                className="h-full w-full object-cover grayscale"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
