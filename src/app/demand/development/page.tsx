import { createOpenGraph } from '@/lib/const/Ogp';
import '../../globals.css';
import BreadcrumbsNavigation from '../../BreadcrumbsNavigation';
import KeyVisual from './KeyVisual';
import Service from './Service';
import Case from './Case';
import Point from './Point';
import Flow from './Flow';
import Faq from './Faq';
import Contact from '../components/Contact';
import Company from '../components/Company';
import { demandDevelopmentTitle } from '@/lib/const/BreadCrumbTitle';
import { contact } from '../../../lib/const/Link';
import JsonLd from '@/components/JsonLd';
import { createServiceData } from '@/lib/const/StructuredData';

export const metadata = {
  openGraph: createOpenGraph('/demand/development/'),
  title:
    'ソフトウェア開発の相談・依頼 | 開発実績多数！ソフトウェア開発の依頼は株式会社レクトへ',
  description:
    'Webサービスの開発、既存サイトの改修、CMS構築、ホームページ制作のご相談を承ります。エンジニアが窓口となり、小さな案件にも対応。相談・お見積もりは無料です。',
  robots: 'index,follow',
  alternates: {
    canonical: 'https://re-ct.co.jp/demand/development/',
  },
};

const Demand = () => {
  return (
    <main style={{ color: '#000' }}>
      <JsonLd
        data={createServiceData({
          name: 'ソフトウェア開発の相談・依頼',
          serviceType: 'Web開発',
          description: metadata.description,
          path: '/demand/development/',
        })}
      />
      <KeyVisual />
      <Service />
      <Case />
      <Point />
      <Flow />
      <Faq />
      <Contact url={contact} />
      <Company />
      <BreadcrumbsNavigation titles={demandDevelopmentTitle} />
    </main>
  );
};

export default Demand;
