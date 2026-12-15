import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandTiktok,
  IconBrandWhatsapp,
  IconBrandYoutube,
} from '@tabler/icons-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Container } from '@/components/container';

const QUICK_LINKS = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Barberos', href: '#barberos' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'Reservar cita', href: '#reservar' },
];

const SOCIAL_LINKS = [
  { label: 'TikTok', href: 'https://tiktok.com', icon: IconBrandTiktok },
  { label: 'Facebook', href: 'https://facebook.com', icon: IconBrandFacebook },
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    icon: IconBrandInstagram,
  },
  { label: 'YouTube', href: 'https://youtube.com', icon: IconBrandYoutube },
];

const WHATSAPP_URL = 'https://wa.me/51987654321';

async function getCurrentYear() {
  'use cache';
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <>
      <footer className="bg-surface-dark py-12 pb-28 text-white md:pb-12">
        <Container>
          <div className="flex flex-col gap-8 px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-8 border-b border-surface-graphite pb-8 md:grid-cols-12">
              {/* Marca y Política de Citas */}
              <div className="flex flex-col gap-3 md:col-span-5">
                <div className="flex items-center gap-3">
                  <img
                    src="/logo.png"
                    alt="French Barber Studio"
                    className="h-10 w-auto object-contain brightness-200 invert"
                  />
                </div>
                <p className="max-w-prose text-xs leading-[18px] text-outline-shadow">
                  Política de citas: agradecemos llegar 5 minutos antes.
                  Contamos con una tolerancia máxima de 10 minutos para respetar
                  la agenda del siguiente cliente.
                </p>
              </div>

              {/* Enlaces Rápidos */}
              <div className="flex flex-col gap-3 md:col-span-4">
                <span className="text-[11px] leading-4 font-semibold text-outline-shadow uppercase">
                  Enlaces rápidos
                </span>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {QUICK_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="text-sm text-white transition-colors duration-150 hover:text-outline-shadow"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Redes Sociales */}
              <div className="flex flex-col gap-3 md:col-span-3">
                <span className="text-[11px] leading-4 font-semibold text-outline-shadow uppercase">
                  Redes sociales
                </span>
                <div className="flex items-center gap-4">
                  {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="text-white transition-colors duration-150 hover:text-outline-shadow"
                    >
                      <Icon className="size-5" stroke={1.5} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Barra Inferior */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-outline-shadow">
                &copy; {year} French Barber Studio. Todos los derechos
                reservados.
              </span>
              <span className="text-xs text-outline-shadow">
                San Juan de Miraflores · Lima, Perú
              </span>
            </div>
          </div>
        </Container>
      </footer>

      {/* Barra Fija Inferior en Mobile */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-3 border-t border-outline-subtle bg-surface px-4 py-3 md:hidden">
        <a
          href="#reservar"
          className={cn(
            buttonVariants({ variant: 'default' }),
            'w-full bg-primary text-[14px] font-semibold text-primary-foreground hover:bg-primary-solid'
          )}
        >
          Reservar cita
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: 'outline' }),
            'w-full gap-2 border-[1.5px] border-on-surface bg-surface text-[14px] font-semibold text-on-surface hover:bg-surface-subtle'
          )}
        >
          <IconBrandWhatsapp className="size-4" stroke={1.5} />
          WhatsApp
        </a>
      </div>
    </>
  );
}
