'use client';

import { useState } from 'react';
import { type ServiceCategory, SERVICES } from '@/lib/barber-data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Container } from '@/components/container';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

const CATEGORIES: { value: 'todos' | ServiceCategory; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'cortes', label: 'Cortes' },
  { value: 'barba', label: 'Barba y Afeitado' },
  { value: 'combos', label: 'Combos' },
  { value: 'tratamientos', label: 'Tratamientos' },
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<
    'todos' | ServiceCategory
  >('todos');

  const filteredServices =
    activeCategory === 'todos'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section
      id="servicios"
      className="border-b border-outline-subtle bg-surface-subtle py-14 lg:py-20"
    >
      <Container>
        <div className="flex flex-col gap-8 px-6 lg:px-8">
          {/* Encabezado y Tabs */}
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="flex max-w-prose flex-col gap-2">
              <span className="text-[11px] leading-4 font-semibold text-on-surface-muted uppercase">
                Menú del Estudio
              </span>
              <h2 className="font-display text-[26px] leading-8 font-extrabold text-on-surface uppercase lg:text-[32px] lg:leading-[38px]">
                Servicios y Precios
              </h2>
            </div>

            <Tabs
              value={activeCategory}
              onValueChange={(val) =>
                setActiveCategory(val as 'todos' | ServiceCategory)
              }
            >
              <TabsList className="h-auto flex-wrap justify-start gap-1.5 bg-transparent p-0">
                {CATEGORIES.map((cat) => (
                  <TabsTrigger
                    key={cat.value}
                    value={cat.value}
                    className="h-10 rounded border border-outline-input bg-surface px-4 text-[13px] font-medium text-on-surface transition-colors data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    {cat.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          {/* Cuadrícula de Servicios */}
          <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between gap-4 rounded-md border border-outline-subtle bg-surface p-6 transition-colors duration-150 hover:border-on-surface"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-[15px] leading-5 font-bold text-on-surface uppercase">
                      {service.name}
                    </h3>
                    <p className="text-sm leading-[21px] text-on-surface-muted">
                      {service.description}
                    </p>
                  </div>
                  <span className="shrink-0 font-display text-[22px] leading-7 font-bold text-on-surface tabular-nums">
                    S/ {service.price.toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-outline-subtle pt-3">
                  <Badge
                    variant="secondary"
                    className="rounded bg-surface-subtle px-2.5 py-1 text-[11px] font-semibold text-on-surface-muted tabular-nums"
                  >
                    {service.durationMin} min
                  </Badge>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => onSelectService(service.id)}
                    className="border-[1.5px] border-on-surface bg-transparent px-4 text-[13px] font-medium text-on-surface transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    Reservar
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
