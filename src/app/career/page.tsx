import { createOpenGraph } from '@/lib/const/Ogp';
import '../globals.css';
import Contact from './Contact';
import Flow from './Flow';
import Advisors from './Advisors';
import Features from './Features';
import KeyVisual from './KeyVisual';
import JsonLd from '@/components/JsonLd';
import { createServiceData } from '@/lib/const/StructuredData';

export const metadata = {
  openGraph: createOpenGraph('/career/', 'repros'),
  title: 'エンジニアのお悩みを無料でサポート Re:ProS Career',
  description:
    'キャリアのモヤモヤ、現役エンジニアと話してみませんか？現場を知るプロが、スキル評価や成長ロードマップを個別に提案。転職意欲の有無は問いません。まずは今の悩みをお聞かせください。',
  robots: 'index,follow',
  alternates: {
    canonical: 'https://re-ct.co.jp/career/',
  },
};

const Career = () => {
  return (
    <main style={{ color: '#000' }}>
      <JsonLd
        data={createServiceData({
          name: 'Re:ProS Career',
          serviceType: 'エンジニア向けキャリア相談',
          description: metadata.description,
          path: '/career/',
          audienceType: 'キャリアに悩みのあるエンジニア',
          offers: { '@type': 'Offer', price: 0, priceCurrency: 'JPY' },
        })}
      />
      <KeyVisual />
      <Features />
      <Advisors />
      <Flow />
      <Contact />
    </main>
  );
};

export default Career;
