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
  title: '株式会社レクト | 愛知県豊川市のシステム開発・プログラミング教室',
  description:
    '愛知県豊川市の株式会社レクト。プログラミング教室Re:ProSの運営とフランチャイズ募集、Webシステムの開発支援や生成AIの導入支援、エンジニアのキャリア支援を行っています。',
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
