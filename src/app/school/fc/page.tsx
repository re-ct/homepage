import { createOpenGraph } from '@/lib/const/Ogp';
import '../../globals.css';
import BreadcrumbsNavigation from '../../BreadcrumbsNavigation';
import { fcTopTitle } from '@/lib/const/BreadCrumbTitle';
import Curriculum from './Curriculum';
import KeyVisual from './KeyVisual';
import Feature from './Feature';
import Fee from './Fee';
import Comparison from './Comparison';
import Flow from './Flow';
import Faq from './Faq';
import Contact from './Contact';
import JsonLd from '@/components/JsonLd';
import { fcData } from '@/lib/const/StructuredData';

export const metadata = {
  openGraph: createOpenGraph('/school/fc/', 'repros'),
  title:
    'こども向けプログラミング教室のフランチャイズパートナー募集 | プログラミング教室 Re:ProS(レプロス repros)',
  description:
    'Re:Pros(レプロス repros)のFCはプログラミングの知識や経験がない未経験の方でも専門的な教材の導入が行えます。小学生・中学生・高校生向けこどもプログラミング教室のフランチャイズパートナーを募集しています。授業の流れや解説がすべて教材にまとまっているため、たくさんのプログラミング知識は必要ありません。まずはお気軽にご相談ください。',
  robots: 'index,follow',
  alternates: {
    canonical: 'https://re-ct.co.jp/school/fc/',
  },
};

const School = () => {
  return (
    <main>
      <JsonLd data={fcData} />
      <KeyVisual />
      <Feature />
      <Fee />
      <Comparison />
      <Curriculum />
      <Flow />
      <Faq />
      <Contact />
      <BreadcrumbsNavigation titles={fcTopTitle} />
    </main>
  );
};

export default School;
