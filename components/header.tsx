import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Container } from '@/components/container';

const NAV_LINKS = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Barberos', href: '#barberos' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Ubicación', href: '#ubicacion' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-outline-subtle bg-surface/95 backdrop-blur-xs">
      <Container>
        <div className="flex h-20 items-center justify-between gap-4 px-6 lg:px-8">
          {/* Identidad */}
          <Link href="#inicio" className="flex shrink-0 items-center gap-3">
            <img
              src="/logo.png"
              alt="Emblema French Barber Studio"
              className="h-10 w-auto object-contain"
            />
          </Link>

          {/* Navegación Desktop */}
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium text-on-surface-muted transition-colors duration-150 hover:text-on-surface"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Principal */}
          <div className="flex items-center gap-3">
            <a
              href="#reservar"
              className={cn(
                buttonVariants({ variant: 'default' }),
                'bg-primary px-5 text-[14px] font-semibold text-primary-foreground transition-all duration-150 hover:-translate-y-0.5 hover:bg-primary-solid hover:shadow-md'
              )}
            >
              Reservar cita
            </a>
          </div>
        </div>
      </Container>
    </header>
  );
}
