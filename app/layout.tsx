import type { Metadata } from 'next'
import { Inter_Tight, Instrument_Serif } from 'next/font/google'
import './globals.css'

const interTight = Inter_Tight({
  variable: '--font-sans',
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600'],
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  variable: '--font-serif',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Роман Бронских — парсинг, автоматизация, сайты на Next.js',
  description:
    'Парсинг, автоматизация на n8n, интеграции API, боты и сайты на Next.js. 5 лет коммерческой разработки. ИП Бронских Р.А.',
  metadataBase: new URL('https://portfolio.local'),
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: '/',
    siteName: 'Роман Бронских',
    title: 'Роман Бронских — парсинг, автоматизация, сайты на Next.js',
    description: 'Парсинг, автоматизация, сайты на Next.js',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Роман Бронских — разработка',
    description: 'Парсинг, автоматизация, сайты на Next.js',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${interTight.variable} ${instrumentSerif.variable}`}>
      <body className="bg-bg text-fg antialiased">{children}</body>
    </html>
  )
}
