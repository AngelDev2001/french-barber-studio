'use client';

import { useState } from 'react';
import { BarbersSection } from '@/components/sections/barbers-section';
import { BookingWizard } from '@/components/sections/booking-wizard';
import { GalleryReviewsSection } from '@/components/sections/gallery-reviews-section';
import { HeroSection } from '@/components/sections/hero-section';
import { LocationContactSection } from '@/components/sections/location-contact-section';
import { ServicesSection } from '@/components/sections/services-section';

export default function HomePage() {
  const [step, setStep] = useState<number | 'confirm'>(1);
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([
    'corte-editorial',
  ]);
  const [selectedBarberId, setSelectedBarberId] = useState<string>('any');

  function scrollToBooking() {
    document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth' });
  }

  function handleQuickSelectService(serviceId: string) {
    setSelectedServiceIds([serviceId]);
    setStep(1);
    scrollToBooking();
  }

  function handleToggleService(serviceId: string) {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  }

  function handleSelectBarberAndScroll(barberId: string) {
    setSelectedBarberId(barberId);
    setStep(selectedServiceIds.length > 0 ? 3 : 1);
    scrollToBooking();
  }

  return (
    <>
      <HeroSection />
      <ServicesSection onSelectService={handleQuickSelectService} />
      <BookingWizard
        step={step}
        onStepChange={setStep}
        selectedServiceIds={selectedServiceIds}
        onToggleService={handleToggleService}
        selectedBarberId={selectedBarberId}
        onSelectBarber={setSelectedBarberId}
      />
      <BarbersSection onSelectBarberAndScroll={handleSelectBarberAndScroll} />
      <GalleryReviewsSection />
      <LocationContactSection />
    </>
  );
}
