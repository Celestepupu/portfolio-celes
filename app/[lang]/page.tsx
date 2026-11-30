import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getDictionary, hasLocale } from './dictionaries'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
import About from '@/components/About'
import Curriculum from '@/components/Curriculum'
import Footer from '@/components/Footer'
import { shareMetadata } from '@/lib/site'

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  const meta = (await getDictionary(lang)).meta
  return shareMetadata({
    title: meta.og_title,
    description: meta.og_description,
    path: `/${lang}`,
    image: '/og/home.png',
  })
}

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()

  const dict = await getDictionary(lang)

  return (
    <>
      <Navbar lang={lang} navDict={dict.nav} />
      <main>
        <Hero dict={dict.hero} />
        <Projects lang={lang} dict={dict.home.projects} />
        <About dict={dict.home.about} />
        <Curriculum dict={dict.home.curriculum} />
      </main>
      <Footer navDict={dict.nav} footerDict={dict.footer} />
    </>
  )
}
