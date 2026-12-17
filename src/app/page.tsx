import { createOpenGraph } from '@/lib/const/Ogp';
import './globals.css';
import Kv from '../modules/Kv';
import Company from '../modules/Company';
import Business from '../modules/Business';
import Contact from '@/modules/Contact';
import BreadcrumbsNavigation from './BreadcrumbsNavigation';
import { schoolTopTitle } from '@/lib/const/BreadCrumbTitle';
import JsonLd from '@/components/JsonLd';
import { organizationData } from '@/lib/const/StructuredData';

export const metadata = {
  openGraph: createOpenGraph('/'),
  title: '株式会社レクト',
  description: '開発業務の請負やプログラミング教室の運営を行っております。',
  robots: 'index,follow',
  alternates: {
    canonical: 'https://re-ct.co.jp',
  },
};

export default function Home() {
  return (
    <main>
      <JsonLd data={organizationData} />
      <Kv />
      <Business />
      <Company />
      <Contact />
      <BreadcrumbsNavigation titles={schoolTopTitle} />
    </main>
  );
}
