import { createOpenGraph } from '@/lib/const/Ogp';
import '../../globals.css';
import BreadcrumbsNavigation from '../../BreadcrumbsNavigation';
import KeyVisual from './KeyVisual';
import Worry from './Worry';
import Reason from './Reason';
import Service from './Service';
import Case from './Case';
import Flow from './Flow';
import Faq from './Faq';
import Contact from './Contact';
import { demandAiTitle } from '@/lib/const/BreadCrumbTitle';
import JsonLd from '@/components/JsonLd';
import { createServiceData } from '@/lib/const/StructuredData';

export const metadata = {
  openGraph: createOpenGraph('/demand/ai/'),
  title: 'AI導入・活用支援 | 株式会社レクト',
  description:
    'AIを使いたいけれど、何から始めればいいか分からない企業のお悩みを、AIを実務で活用するエンジニアが解決。課題整理から導入・開発・運用改善まで、必要な支援を提供します。',
  robots: 'index,follow',
  alternates: {
    canonical: 'https://re-ct.co.jp/demand/ai/',
  },
};

const DemandAi = () => {
  return (
    <main style={{ color: '#000' }}>
      <JsonLd
        data={createServiceData({
          name: 'AI導入・活用支援',
          serviceType: 'AI導入支援',
          description: metadata.description,
          path: '/demand/ai/',
          audienceType: 'AIの導入・活用を検討している企業',
        })}
      />
      <KeyVisual />
      <Worry />
      <Service />
      <Case />
      <Reason />
      <Flow />
      <Faq />
      <Contact />
      <BreadcrumbsNavigation titles={demandAiTitle} />
    </main>
  );
};

export default DemandAi;
