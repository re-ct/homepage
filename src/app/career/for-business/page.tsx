import { createOpenGraph } from '@/lib/const/Ogp';
import '../../globals.css';
import Contact from './Contact';
import Advisor from './Advisor';
import Plan from './Plan';
import Engineers from './Engineers';
import KeyVisual from './KeyVisual';
import About from './About';
import JsonLd from '@/components/JsonLd';
import { createServiceData } from '@/lib/const/StructuredData';

export const metadata = {
  openGraph: createOpenGraph('/career/for-business/', 'repros'),
  title: '【採用担当者向け】Re:ProS Career',
  description:
    'ITエンジニア採用に特化した専門エージェントサービスです。現役エンジニアのキャリアアドバイザーが、貴社の現場に合う人材を厳選紹介。入社決定時のみ費用が発生する完全成功報酬型です。',
  robots: 'index,follow',
  alternates: {
    canonical: 'https://re-ct.co.jp/career/for-business/',
  },
};

const CareerForBusiness = () => {
  return (
    <main style={{ color: '#000' }}>
      <JsonLd
        data={createServiceData({
          name: 'Re:ProS Career（採用企業向け）',
          serviceType: 'ITエンジニア専門の人材紹介',
          description: metadata.description,
          path: '/career/for-business/',
          audienceType: 'ITエンジニアを採用したい企業',
        })}
      />
      <KeyVisual />
      <About />
      <Engineers />
      <Plan />
      <Advisor />
      <Contact />
    </main>
  );
};

export default CareerForBusiness;
