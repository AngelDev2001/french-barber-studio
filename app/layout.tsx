import type { Metadata } from 'next';
import { Geist_Mono, Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['700', '800'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'French Barber Studio | Barbería en San Juan de Miraflores, Lima',
    template: '%s | French Barber Studio',
  },
  description:
    'Precisión clásica y estilo contemporáneo en San Juan de Miraflores, Lima. Cortes a medida con tijera y máquina, fade, diseño de barba a navaja y ritual de toalla caliente. Reserva tu cita en línea.',
  keywords: [
    'barbería en San Juan de Miraflores',
    'barber studio Lima',
    'corte de cabello hombre SJM',
    'skin fade Lima',
    'arreglo de barba a navaja',
    'ritual de toalla caliente',
    'French Barber Studio',
    'reservar cita barbería Lima',
  ],
  authors: [{ name: 'French Barber Studio' }],
  creator: 'French Barber Studio',
  publisher: 'French Barber Studio',
  icons: {
    icon: [
      { url: '/favicon.png' },
      { url: '/favicon.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/icons/apple-touch-icon.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    siteName: 'French Barber Studio',
    title: 'French Barber Studio | Precisión Clásica, Estilo Contemporáneo',
    description:
      'Cortes a medida, fade, perfilado de barba a navaja y ritual de toalla caliente en San Juan de Miraflores, Lima. Agenda tu turno en menos de un minuto.',
    // images: [
    //   {
    //     url: "/og-image.jpg",
    //     width: 1200,
    //     height: 630,
    //     alt: "French Barber Studio - San Juan de Miraflores, Lima",
    //   },
    // ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'French Barber Studio | Barbería en San Juan de Miraflores, Lima',
    description:
      'Cortes a medida, arreglo de barba a navaja y ritual de toalla caliente en SJM, Lima. Reserva tu cita online.',
    // images: ["/og-image.jpg"],
  },
  category: 'beauty',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${plusJakartaSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Toaster />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
