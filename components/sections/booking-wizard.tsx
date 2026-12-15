'use client';

import { useMemo, useState } from 'react';
import {
  IconBrandWhatsapp,
  IconCalendarPlus,
  IconCheck,
  IconUsers,
} from '@tabler/icons-react';
import { BARBERS, SERVICES, STUDIO_INFO, TIME_SLOTS } from '@/lib/barber-data';
import { Button, buttonVariants } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Container } from '@/components/container';

export interface BookingWizardProps {
  step: number | 'confirm';
  onStepChange: (step: number | 'confirm') => void;
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  selectedBarberId: string;
  onSelectBarber: (barberId: string) => void;
}

const STEPS = [
  { num: 1, label: '01. Servicios' },
  { num: 2, label: '02. Barbero' },
  { num: 3, label: '03. Fecha y Hora' },
  { num: 4, label: '04. Tus Datos' },
];

export function BookingWizard({
  step,
  onStepChange,
  selectedServiceIds,
  onToggleService,
  selectedBarberId,
  onSelectBarber,
}: BookingWizardProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string>('10:30');

  // Datos del cliente
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientNotes, setClientNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [bookingCode, setBookingCode] = useState('FBS-842');

  const chosenServices = useMemo(
    () => SERVICES.filter((s) => selectedServiceIds.includes(s.id)),
    [selectedServiceIds]
  );

  const totalMinutes = useMemo(
    () => chosenServices.reduce((acc, s) => acc + s.durationMin, 0),
    [chosenServices]
  );

  const totalPrice = useMemo(
    () => chosenServices.reduce((acc, s) => acc + s.price, 0),
    [chosenServices]
  );

  const chosenBarberName = useMemo(() => {
    if (selectedBarberId === 'any') return 'Cualquier barbero disponible';
    return (
      BARBERS.find((b) => b.id === selectedBarberId)?.name ??
      'Cualquier barbero disponible'
    );
  }, [selectedBarberId]);

  const formattedDate = useMemo(() => {
    if (!selectedDate) return 'Fecha por definir';
    return new Intl.DateTimeFormat('es-PE', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(selectedDate);
  }, [selectedDate]);

  const serviceSummaryText =
    chosenServices.map((s) => s.name).join(', ') ||
    'Ningún servicio seleccionado';

  function handleConfirmSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (
      !clientName.trim() ||
      clientPhone.trim().length < 9 ||
      !clientEmail.includes('@')
    ) {
      setFormError(
        'Por favor completa tu nombre, un celular válido de 9 dígitos y tu correo.'
      );
      return;
    }
    setFormError(null);
    const randomNum = Math.floor(100 + Math.random() * 900);
    setBookingCode(`FBS-${randomNum}`);
    onStepChange('confirm');
  }

  // Enlaces dinámicos para la pantalla de confirmación
  const googleCalendarUrl = useMemo(() => {
    const title = encodeURIComponent(
      `Cita en ${STUDIO_INFO.name} (${bookingCode})`
    );
    const details = encodeURIComponent(
      `Servicios: ${serviceSummaryText}\nBarbero: ${chosenBarberName}\nTotal estimado: S/ ${totalPrice.toFixed(2)}`
    );
    const location = encodeURIComponent(
      `${STUDIO_INFO.address}, ${STUDIO_INFO.addressReference}`
    );
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
  }, [bookingCode, serviceSummaryText, chosenBarberName, totalPrice]);

  const whatsappConfirmUrl = useMemo(() => {
    const message = encodeURIComponent(
      `Hola ${STUDIO_INFO.name}, acabo de agendar mi cita (${bookingCode}):\n• Servicio: ${serviceSummaryText}\n• Barbero: ${chosenBarberName}\n• Fecha y hora: ${formattedDate} a las ${selectedTime}\n• Nombre: ${clientName}`
    );
    return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${message}`;
  }, [
    bookingCode,
    serviceSummaryText,
    chosenBarberName,
    formattedDate,
    selectedTime,
    clientName,
  ]);

  const currentNumericStep = step === 'confirm' ? 5 : step;

  return (
    <section
      id="reservar"
      className="border-b border-outline-subtle bg-surface py-14 lg:py-20"
    >
      <Container>
        <div className="flex flex-col gap-8 px-6 lg:px-8">
          <div className="flex flex-col gap-2">
            <span className="text-[11px] leading-4 font-semibold text-on-surface-muted uppercase">
              Reserva en Línea
            </span>
            <h2 className="font-display text-[26px] leading-8 font-extrabold text-on-surface uppercase lg:text-[32px] lg:leading-[38px]">
              Agenda tu Cita en 4 Pasos
            </h2>
          </div>

          <div className="overflow-hidden rounded-md border border-outline-subtle bg-surface">
            {/* Barra Superior de Progreso */}
            <div className="bg-surface-dark px-6 py-5 text-white">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-2">
                {STEPS.map((s) => {
                  const isCompletedOrActive = s.num <= currentNumericStep;
                  const canClick =
                    step !== 'confirm' &&
                    (s.num === 1 || selectedServiceIds.length > 0);

                  return (
                    <button
                      key={s.num}
                      type="button"
                      disabled={!canClick}
                      onClick={() => canClick && onStepChange(s.num)}
                      className="flex flex-col items-start gap-1.5 text-left disabled:cursor-default"
                    >
                      <span
                        className={cn(
                          'text-[11px] leading-4 font-semibold uppercase tabular-nums transition-colors',
                          isCompletedOrActive
                            ? 'text-white'
                            : 'text-outline-shadow'
                        )}
                      >
                        {s.label}
                      </span>
                      <span
                        className={cn(
                          'h-1 w-full rounded-full transition-colors',
                          isCompletedOrActive
                            ? 'bg-white'
                            : 'bg-surface-graphite'
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cuerpo del Asistente */}
            <div className="flex flex-col gap-6 p-6 lg:p-8">
              {/* PASO 1: SERVICIOS */}
              {step === 1 && (
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-[20px] leading-7 font-bold text-on-surface uppercase lg:text-[22px]">
                      Selecciona uno o varios servicios
                    </h3>
                    <p className="text-sm text-on-surface-muted">
                      Calculamos automáticamente la duración total y el monto en
                      Soles.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {SERVICES.map((service) => {
                      const checked = selectedServiceIds.includes(service.id);
                      return (
                        <div
                          key={service.id}
                          role="checkbox"
                          aria-checked={checked}
                          tabIndex={0}
                          onClick={() => onToggleService(service.id)}
                          onKeyDown={(e) => {
                            if (e.key === ' ' || e.key === 'Enter') {
                              e.preventDefault();
                              onToggleService(service.id);
                            }
                          }}
                          className={cn(
                            'flex cursor-pointer items-center justify-between gap-4 rounded border p-4 transition-colors duration-150',
                            checked
                              ? 'border-[1.5px] border-primary bg-surface-subtle'
                              : 'border-outline-input bg-surface hover:border-on-surface'
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={cn(
                                'flex size-5 shrink-0 items-center justify-center rounded-sm border transition-colors',
                                checked
                                  ? 'border-primary bg-primary text-primary-foreground'
                                  : 'border-outline-input bg-surface'
                              )}
                            >
                              {checked && (
                                <IconCheck className="size-3.5" stroke={2} />
                              )}
                            </span>
                            <div className="flex flex-col">
                              <span className="text-[14px] font-semibold text-on-surface">
                                {service.name}
                              </span>
                              <span className="text-xs text-on-surface-muted tabular-nums">
                                {service.durationMin} min
                              </span>
                            </div>
                          </div>

                          <span className="shrink-0 text-[14px] font-semibold text-on-surface tabular-nums">
                            S/ {service.price.toFixed(2)}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 rounded bg-surface-subtle p-4">
                    <div className="flex flex-wrap items-center gap-6">
                      <span className="text-sm text-on-surface-muted tabular-nums">
                        Tiempo total:{' '}
                        <strong className="text-on-surface">
                          {totalMinutes} min
                        </strong>
                      </span>
                      <span className="text-sm text-on-surface-muted tabular-nums">
                        Total:{' '}
                        <strong className="text-on-surface">
                          S/ {totalPrice.toFixed(2)}
                        </strong>
                      </span>
                    </div>

                    <Button
                      type="button"
                      disabled={selectedServiceIds.length === 0}
                      onClick={() => onStepChange(2)}
                      className="bg-primary px-6 text-[14px] font-semibold text-primary-foreground hover:bg-primary-solid"
                    >
                      Continuar a Barbero
                    </Button>
                  </div>
                </div>
              )}

              {/* PASO 2: BARBERO */}
              {step === 2 && (
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-[20px] leading-7 font-bold text-on-surface uppercase lg:text-[22px]">
                      Elige a tu barbero
                    </h3>
                    <p className="text-sm text-on-surface-muted">
                      Selecciona un especialista o el primer horario libre del
                      estudio.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Opción Cualquier Barbero */}
                    <button
                      type="button"
                      onClick={() => onSelectBarber('any')}
                      className={cn(
                        'flex flex-col justify-between gap-3 rounded-md p-4 text-left transition-colors duration-150',
                        selectedBarberId === 'any'
                          ? 'border-[1.5px] border-primary bg-surface-subtle'
                          : 'border border-outline-subtle bg-surface hover:border-on-surface'
                      )}
                    >
                      <div className="flex size-12 items-center justify-center rounded-full border border-outline-subtle bg-surface">
                        <IconUsers
                          className="size-5 text-on-surface"
                          stroke={1.5}
                        />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[14px] font-semibold text-on-surface">
                          Cualquier barbero disponible
                        </span>
                        <span className="text-xs text-on-surface-muted">
                          Mayor disponibilidad
                        </span>
                      </div>
                    </button>

                    {/* Tarjetas de Barberos */}
                    {BARBERS.map((barber) => {
                      const isSelected = selectedBarberId === barber.id;
                      return (
                        <button
                          key={barber.id}
                          type="button"
                          onClick={() => onSelectBarber(barber.id)}
                          className={cn(
                            'flex flex-col justify-between gap-3 rounded-md p-4 text-left transition-colors duration-150',
                            isSelected
                              ? 'border-[1.5px] border-primary bg-surface-subtle'
                              : 'border border-outline-subtle bg-surface hover:border-on-surface'
                          )}
                        >
                          <img
                            src={barber.image}
                            alt={barber.name}
                            className="size-12 rounded-full object-cover object-top grayscale"
                          />
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[14px] font-semibold text-on-surface">
                              {barber.name}
                            </span>
                            <span className="text-xs text-on-surface-muted">
                              {barber.role}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => onStepChange(1)}
                      className="border-[1.5px] border-on-surface bg-transparent px-5 text-[14px] font-semibold text-on-surface hover:bg-surface-subtle"
                    >
                      Atrás
                    </Button>
                    <Button
                      type="button"
                      onClick={() => onStepChange(3)}
                      className="bg-primary px-6 text-[14px] font-semibold text-primary-foreground hover:bg-primary-solid"
                    >
                      Elegir Fecha y Hora
                    </Button>
                  </div>
                </div>
              )}

              {/* PASO 3: FECHA Y HORA */}
              {step === 3 && (
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-[20px] leading-7 font-bold text-on-surface uppercase lg:text-[22px]">
                      Fecha y horario disponible
                    </h3>
                    <p className="text-sm text-on-surface-muted">
                      Selecciona el día en el calendario y tu franja preferida.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="flex flex-col items-center justify-center rounded-md border border-outline-subtle p-4 lg:col-span-6">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        disabled={(date) => {
                          const today = new Date();
                          today.setHours(0, 0, 0, 0);
                          return date < today;
                        }}
                        className="rounded-md"
                      />
                    </div>

                    <div className="flex flex-col gap-4 lg:col-span-6">
                      <span className="text-[13px] font-medium text-on-surface">
                        Horarios disponibles ({formattedDate})
                      </span>
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                        {TIME_SLOTS.map(({ time, available }) => {
                          const isSelected = selectedTime === time && available;
                          return (
                            <button
                              key={time}
                              type="button"
                              disabled={!available}
                              onClick={() => setSelectedTime(time)}
                              className={cn(
                                'inline-flex h-10 items-center justify-center rounded border px-3 text-[13px] font-medium tabular-nums transition-colors duration-150',
                                !available &&
                                  'cursor-not-allowed border-outline-subtle bg-surface-subtle text-on-surface-muted line-through opacity-70',
                                available &&
                                  !isSelected &&
                                  'border-outline-input bg-surface text-on-surface hover:border-on-surface',
                                isSelected &&
                                  'border-primary bg-primary text-primary-foreground'
                              )}
                            >
                              {time}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Resumen Acumulado */}
                  <div className="rounded border border-outline-subtle bg-surface-subtle p-4">
                    <span className="text-sm text-on-surface tabular-nums">
                      {serviceSummaryText} · {chosenBarberName} · {totalMinutes}{' '}
                      min · <strong>S/ {totalPrice.toFixed(2)}</strong>
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => onStepChange(2)}
                      className="border-[1.5px] border-on-surface bg-transparent px-5 text-[14px] font-semibold text-on-surface hover:bg-surface-subtle"
                    >
                      Atrás
                    </Button>
                    <Button
                      type="button"
                      disabled={!selectedDate || !selectedTime}
                      onClick={() => onStepChange(4)}
                      className="bg-primary px-6 text-[14px] font-semibold text-primary-foreground hover:bg-primary-solid"
                    >
                      Continuar a Datos
                    </Button>
                  </div>
                </div>
              )}

              {/* PASO 4: TUS DATOS */}
              {step === 4 && (
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-[20px] leading-7 font-bold text-on-surface uppercase lg:text-[22px]">
                      Confirma tu reserva
                    </h3>
                    <p className="text-sm text-on-surface-muted">
                      Sin registro obligatorio. Recibirás confirmación inmediata
                      por WhatsApp y correo.
                    </p>
                  </div>

                  <div className="rounded border border-outline-subtle bg-surface-subtle p-4">
                    <span className="text-sm text-on-surface tabular-nums">
                      {serviceSummaryText} · {chosenBarberName} ·{' '}
                      {formattedDate}, {selectedTime} (
                      <strong>S/ {totalPrice.toFixed(2)}</strong>)
                    </span>
                  </div>

                  <form
                    onSubmit={handleConfirmSubmit}
                    className="grid grid-cols-1 gap-4 md:grid-cols-2"
                  >
                    <div className="flex flex-col gap-1.5">
                      <Label
                        htmlFor="booking-name"
                        className="text-[13px] font-medium text-on-surface"
                      >
                        Nombre completo
                      </Label>
                      <Input
                        id="booking-name"
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Ej. Diego Quispe"
                        className="border-outline-input bg-surface text-on-surface placeholder:text-outline-shadow focus-visible:border-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <Label
                        htmlFor="booking-phone"
                        className="text-[13px] font-medium text-on-surface"
                      >
                        Celular / WhatsApp
                      </Label>
                      <Input
                        id="booking-phone"
                        type="tel"
                        required
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="+51 987 654 321"
                        className="border-outline-input bg-surface text-on-surface tabular-nums placeholder:text-outline-shadow focus-visible:border-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <Label
                        htmlFor="booking-email"
                        className="text-[13px] font-medium text-on-surface"
                      >
                        Correo electrónico
                      </Label>
                      <Input
                        id="booking-email"
                        type="email"
                        required
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="tu@correo.pe"
                        className="border-outline-input bg-surface text-on-surface placeholder:text-outline-shadow focus-visible:border-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <Label
                        htmlFor="booking-notes"
                        className="text-[13px] font-medium text-on-surface"
                      >
                        Notas opcionales
                      </Label>
                      <Input
                        id="booking-notes"
                        type="text"
                        value={clientNotes}
                        onChange={(e) => setClientNotes(e.target.value)}
                        placeholder="Preferencia de largo o detalle"
                        className="border-outline-input bg-surface text-on-surface placeholder:text-outline-shadow focus-visible:border-primary"
                      />
                    </div>

                    {formError && (
                      <p
                        role="alert"
                        className="text-xs text-status-error md:col-span-2"
                      >
                        {formError}
                      </p>
                    )}

                    <div className="flex items-center justify-between pt-2 md:col-span-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => onStepChange(3)}
                        className="border-[1.5px] border-on-surface bg-transparent px-5 text-[14px] font-semibold text-on-surface hover:bg-surface-subtle"
                      >
                        Atrás
                      </Button>
                      <Button
                        type="submit"
                        className="h-11 bg-primary px-6 text-[14px] font-semibold text-primary-foreground transition-all duration-150 hover:-translate-y-0.5 hover:bg-primary-solid hover:shadow-md"
                      >
                        Confirmar reserva
                      </Button>
                    </div>
                  </form>
                </div>
              )}

              {/* VISTA DE CONFIRMACIÓN EXITOSA */}
              {step === 'confirm' && (
                <div className="flex flex-col items-center gap-6 py-4 text-center">
                  <div className="flex size-14 items-center justify-center rounded-full border-[1.5px] border-on-surface">
                    <IconCheck
                      className="size-7 text-on-surface"
                      stroke={1.5}
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-[11px] leading-4 font-semibold text-on-surface-muted uppercase tabular-nums">
                      Código de reserva #{bookingCode}
                    </span>
                    <h3 className="font-display text-[22px] leading-7 font-bold text-on-surface uppercase">
                      ¡Cita confirmada!
                    </h3>
                    <p className="max-w-md text-sm text-on-surface-muted">
                      Tu espacio quedó reservado en nuestro estudio de San Juan
                      de Miraflores.
                    </p>
                  </div>

                  <div className="flex w-full max-w-lg flex-col gap-3 rounded-md border border-outline-subtle bg-surface-subtle p-5 text-left">
                    <div className="flex items-center justify-between border-b border-outline-subtle pb-2">
                      <span className="text-xs text-on-surface-muted">
                        Servicio
                      </span>
                      <span className="text-right text-[13px] font-medium text-on-surface">
                        {serviceSummaryText}
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-b border-outline-subtle pb-2">
                      <span className="text-xs text-on-surface-muted">
                        Fecha y hora
                      </span>
                      <span className="text-[13px] font-medium text-on-surface tabular-nums">
                        {formattedDate} · {selectedTime}
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-b border-outline-subtle pb-2">
                      <span className="text-xs text-on-surface-muted">
                        Barbero
                      </span>
                      <span className="text-[13px] font-medium text-on-surface">
                        {chosenBarberName}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-on-surface-muted">
                        Dirección
                      </span>
                      <span className="text-right text-[13px] font-medium text-on-surface">
                        {STUDIO_INFO.address}, San Juan de Miraflores
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={googleCalendarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: 'default' }),
                        'h-11 gap-2 bg-primary px-6 text-[14px] font-semibold text-primary-foreground hover:bg-primary-solid'
                      )}
                    >
                      <IconCalendarPlus className="size-4" stroke={1.5} />
                      Añadir a Google Calendar
                    </a>

                    <a
                      href={whatsappConfirmUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: 'outline' }),
                        'h-11 gap-2 border-[1.5px] border-on-surface bg-transparent px-6 text-[14px] font-semibold text-on-surface hover:bg-surface-subtle'
                      )}
                    >
                      <IconBrandWhatsapp className="size-4" stroke={1.5} />
                      Enviar detalles por WhatsApp
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => onStepChange(1)}
                    className="text-xs font-medium text-on-surface-muted underline-offset-4 hover:text-on-surface hover:underline"
                  >
                    Agendar otra cita
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
