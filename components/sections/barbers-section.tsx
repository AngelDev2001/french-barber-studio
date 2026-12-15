'use client';

import { BARBERS } from '@/lib/barber-data';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/container';

interface BarbersSectionProps {
  onSelectBarberAndScroll: (barberId: string) => void;
}

export function BarbersSection({
  onSelectBarberAndScroll,
}: BarbersSectionProps) {
  return (
    <section
      id="barberos"
      className="border-b border-outline-subtle bg-surface py-14 lg:py-20"
    >
      <Container>
        <div className="flex flex-col gap-8 px-6 lg:px-8">
          <div className="flex max-w-prose flex-col gap-2">
            <span className="text-[11px] leading-4 font-semibold text-on-surface-muted uppercase">
              Nuestro Equipo
            </span>
            <h2 className="font-display text-[26px] leading-8 font-extrabold text-on-surface uppercase lg:text-[32px] lg:leading-[38px]">
              Maestros Barberos
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {BARBERS.map((barber) => (
              <article
                key={barber.id}
                className="group flex h-full flex-col overflow-hidden rounded-md border border-outline-subtle bg-surface transition-colors duration-150 hover:border-on-surface"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-surface-subtle">
                  <img
                    src={barber.image}
                    alt={barber.name}
                    className="h-full w-full object-cover object-top grayscale transition-all duration-300 ease-out group-hover:scale-[1.02] group-hover:grayscale-0"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-[22px] leading-7 font-bold text-on-surface">
                      {barber.name}
                    </h3>
                    <p className="text-sm leading-[21px] text-on-surface-muted">
                      {barber.role}
                    </p>
                  </div>

                  <Button
                    type="button"
                    onClick={() => onSelectBarberAndScroll(barber.id)}
                    className="w-full bg-primary text-[14px] font-semibold text-primary-foreground hover:bg-primary-solid"
                  >
                    Reservar con {barber.shortName}
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
