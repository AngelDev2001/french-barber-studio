'use client';

import { useState } from 'react';
import { IconBrandWhatsapp, IconMapPin } from '@tabler/icons-react';
import { toast } from 'sonner';
import { STUDIO_INFO } from '@/lib/barber-data';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { Container } from '@/components/container';

export function LocationContactSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [subject, setSubject] = useState('consulta');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;

    setSent(true);
    toast.success(
      'Mensaje enviado. Nuestro equipo responderá en menos de 24 horas.'
    );
    setName('');
    setContact('');
    setMessage('');
  }

  return (
    <section id="ubicacion" className="bg-surface-subtle py-14 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:px-8">
          {/* Columna Izquierda: Mapa y Horarios */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="flex flex-col gap-2">
              <span className="text-[11px] leading-4 font-semibold text-on-surface-muted uppercase">
                Visítanos
              </span>
              <h2 className="font-display text-[26px] leading-8 font-extrabold text-on-surface uppercase lg:text-[32px] lg:leading-[38px]">
                Ubicación y Horarios
              </h2>
            </div>

            {/* Mapa en escala de grises */}
            <div className="aspect-[16/9] w-full overflow-hidden rounded-md border border-outline-subtle bg-surface">
              <iframe
                title="Ubicación French Barber Studio - San Juan de Miraflores"
                src="https://www.google.com/maps?q=San+Juan+de+Miraflores,+Lima,+Peru&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 contrast-110 grayscale"
              />
            </div>

            <div className="flex flex-col gap-5 rounded-md border border-outline-subtle bg-surface p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[14px] font-semibold text-on-surface">
                    {STUDIO_INFO.address}
                  </span>
                  <span className="text-sm text-on-surface-muted">
                    {STUDIO_INFO.addressReference}
                  </span>
                </div>

                <a
                  href={STUDIO_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: 'outline' }),
                    'gap-1.5 border-[1.5px] border-on-surface px-4 text-[13px] font-medium text-on-surface hover:bg-surface-subtle'
                  )}
                >
                  <IconMapPin className="size-4" stroke={1.5} />
                  Cómo llegar
                </a>
              </div>

              <div className="flex flex-col gap-2 border-t border-outline-subtle pt-4">
                <div className="flex items-center justify-between text-sm tabular-nums">
                  <span className="text-on-surface-muted">Lunes a Sábado</span>
                  <span className="font-medium text-on-surface">
                    09:00 AM — 08:00 PM
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm tabular-nums">
                  <span className="text-on-surface-muted">Domingos</span>
                  <span className="font-medium text-on-surface">
                    10:00 AM — 04:00 PM
                  </span>
                </div>
              </div>

              <a
                href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: 'default' }),
                  'h-11 w-full gap-2 bg-primary px-5 text-[14px] font-semibold text-primary-foreground hover:bg-primary-solid'
                )}
              >
                <IconBrandWhatsapp className="size-4" stroke={1.5} />
                Escribir por WhatsApp
              </a>
            </div>
          </div>

          {/* Columna Derecha: Formulario de Contacto Independiente */}
          <div className="lg:col-span-6">
            <div className="flex h-full flex-col gap-6 rounded-md border border-outline-subtle bg-surface p-6 lg:p-8">
              <div className="flex flex-col gap-2">
                <span className="text-[11px] leading-4 font-semibold text-on-surface-muted uppercase">
                  Contacto Directo
                </span>
                <h3 className="font-display text-[20px] leading-7 font-bold text-on-surface uppercase lg:text-[22px]">
                  Escríbenos para consultas, eventos o alianzas
                </h3>
              </div>

              <form
                onSubmit={handleContactSubmit}
                className="flex flex-1 flex-col gap-4"
              >
                <div className="flex flex-col gap-1.5">
                  <Label
                    htmlFor="contact-name"
                    className="text-[13px] font-medium text-on-surface"
                  >
                    Nombre
                  </Label>
                  <Input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre completo"
                    className="border-outline-input bg-surface text-on-surface placeholder:text-outline-shadow focus-visible:border-primary"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label
                    htmlFor="contact-info"
                    className="text-[13px] font-medium text-on-surface"
                  >
                    Correo o Teléfono
                  </Label>
                  <Input
                    id="contact-info"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="nombre@correo.pe o 987 654 321"
                    className="border-outline-input bg-surface text-on-surface placeholder:text-outline-shadow focus-visible:border-primary"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label
                    htmlFor="contact-subject"
                    className="text-[13px] font-medium text-on-surface"
                  >
                    Asunto
                  </Label>
                  <Select value={subject} onValueChange={setSubject}>
                    <SelectTrigger
                      id="contact-subject"
                      className="w-full border-outline-input bg-surface text-on-surface focus:border-primary"
                    >
                      <SelectValue placeholder="Selecciona un asunto" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="consulta">Consulta general</SelectItem>
                      <SelectItem value="eventos">
                        Eventos privados y bodas
                      </SelectItem>
                      <SelectItem value="alianzas">
                        Alianzas y prensa
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-1 flex-col gap-1.5">
                  <Label
                    htmlFor="contact-message"
                    className="text-[13px] font-medium text-on-surface"
                  >
                    Mensaje
                  </Label>
                  <Textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Cuéntanos en qué podemos ayudarte"
                    className="flex-1 border-outline-input bg-surface text-on-surface placeholder:text-outline-shadow focus-visible:border-primary"
                  />
                </div>

                <Button
                  type="submit"
                  className="h-11 w-full bg-primary px-6 text-[14px] font-semibold text-primary-foreground hover:bg-primary-solid"
                >
                  Enviar mensaje
                </Button>

                {sent && (
                  <p className="text-xs text-on-surface">
                    Mensaje enviado. Nuestro equipo responderá en menos de 24
                    horas.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
