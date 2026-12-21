import { createOpenGraph } from '@/lib/const/Ogp';
import '../../globals.css';
import BreadcrumbsNavigation from '../../BreadcrumbsNavigation';
import KeyVisual from './KeyVisual';
import Example from './Example';
import Case from './Case';
import Plan from './Plan';
import Contact from '../components/Contact';
import Company from '../components/Company';
import { adTopTitle } from '@/lib/const/BreadCrumbTitle';
import { adContact } from '../../../lib/const/Link';
import JsonLd from '@/components/JsonLd';
import { createServiceData } from '@/lib/const/StructuredData';
import { adHourlyRate } from '@/lib/const/Prices';

export const metadata = {
  openGraph: createOpenGraph('/demand/ad/'),
  title: 'インタラクティブ広告の制作承ります | 株式会社レクト',
  description:
    `スワイプやタップに反応するインタラクティブ広告を制作し、HTMLファイルで納品します。企画・デザインからの依頼も、実装のみの依頼も可能。料金は1時間${adHourlyRate.toLocaleString()}円（税抜）から要相談です。`,
  robots: 'index,follow',
  alternates: {
    canonical: 'https://re-ct.co.jp/demand/ad/',
  },
};

const Demand = () => {
  return (
    <main style={{ color: '#000' }}>
      <JsonLd
        data={createServiceData({
          name: 'インタラクティブ広告の制作',
          serviceType: 'インタラクティブ広告制作',
          description: metadata.description,
          path: '/demand/ad/',
          offers: {
            '@type': 'Offer',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: adHourlyRate,
              priceCurrency: 'JPY',
              unitCode: 'HUR',
              valueAddedTaxIncluded: false,
            },
          },
        })}
      />
      <KeyVisual />
      <Example />
      <Case />
      <Plan />
      <Contact url={adContact} />
      <Company />
      <BreadcrumbsNavigation titles={adTopTitle} />
    </main>
  );
};

export default Demand;
