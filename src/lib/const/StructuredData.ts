import type { Courses } from './Courses';
import { fcPlan, formatFcFeeInManYen } from './Prices';

const siteUrl = 'https://re-ct.co.jp';
const organizationId = `${siteUrl}/#organization`;
const schoolId = `${siteUrl}/school/#school`;

export const organizationData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': organizationId,
  name: '株式会社レクト',
  url: `${siteUrl}/`,
  foundingDate: '2024-06-03',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'JP',
    addressRegion: '愛知県',
    addressLocality: '豊川市',
    streetAddress: '御津町西方日暮1-12',
  },
};

export const schoolData = {
  '@context': 'https://schema.org',
  '@type': ['EducationalOrganization', 'LocalBusiness'],
  '@id': schoolId,
  name: 'Re:ProS',
  alternateName: ['レプロス', 'repros'],
  description:
    '小学2年生~高校3年生までを対象とした豊川市のプログラミングスクール。',
  url: `${siteUrl}/school/`,
  image: `${siteUrl}/image/ogp_repros.png`,
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'JP',
    postalCode: '441-0312',
    addressRegion: '愛知県',
    addressLocality: '豊川市',
    streetAddress: '御津町西方日暮50番地9',
  },
  parentOrganization: {
    '@type': 'Organization',
    '@id': organizationId,
    name: '株式会社レクト',
    url: `${siteUrl}/`,
  },
  sameAs: ['https://www.instagram.com/repros_programming/'],
};

export const fcData = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}/school/fc/#service`,
  name: 'プログラミング教室 Re:ProS フランチャイズ',
  serviceType: 'こども向けプログラミング教室のフランチャイズ',
  description:
    `小学生〜高校生向けプログラミング教室Re:ProS（レプロス）のフランチャイズ。初期費用${formatFcFeeInManYen(fcPlan.initialFee)}（税抜）、ロイヤリティは生徒数に関わらず月額固定${formatFcFeeInManYen(fcPlan.monthlyRoyalty)}（税抜）、契約期間は最低${fcPlan.minimumContractMonths}ヶ月（以降自動更新）。RobloxとScratchの教材を本部が提供し、プログラミング未経験でも開講できます。`,
  url: `${siteUrl}/school/fc/`,
  image: `${siteUrl}/image/ogp_repros.png`,
  brand: {
    '@type': 'Brand',
    name: 'Re:ProS',
    alternateName: ['レプロス', 'repros'],
  },
  provider: {
    '@type': 'Organization',
    '@id': organizationId,
    name: '株式会社レクト',
    url: `${siteUrl}/`,
  },
  audience: {
    '@type': 'Audience',
    audienceType: 'プログラミング教室の開業・副業を検討している方',
  },
  areaServed: {
    '@type': 'Country',
    name: '日本',
  },
  offers: {
    '@type': 'Offer',
    name: 'Re:ProS フランチャイズ加盟',
    priceSpecification: {
      '@type': 'CompoundPriceSpecification',
      priceCurrency: 'JPY',
      priceComponent: [
        {
          '@type': 'PriceSpecification',
          name: '初期費用',
          price: fcPlan.initialFee,
          priceCurrency: 'JPY',
          valueAddedTaxIncluded: false,
        },
        {
          '@type': 'UnitPriceSpecification',
          name: 'ロイヤリティ（月額固定）',
          price: fcPlan.monthlyRoyalty,
          priceCurrency: 'JPY',
          unitCode: 'MON',
          valueAddedTaxIncluded: false,
        },
      ],
    },
  },
};

export const createFaqData = (
  items: { question: string; answer: string }[],
) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
});

export const createServiceData = (service: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
  audienceType?: string;
  offers?: Record<string, unknown>;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}${service.path}#service`,
  name: service.name,
  serviceType: service.serviceType,
  description: service.description,
  url: `${siteUrl}${service.path}`,
  provider: {
    '@type': 'Organization',
    '@id': organizationId,
    name: '株式会社レクト',
    url: `${siteUrl}/`,
  },
  ...(service.audienceType && {
    audience: {
      '@type': 'Audience',
      audienceType: service.audienceType,
    },
  }),
  ...(service.offers && { offers: service.offers }),
});

export const createCourseData = (course: (typeof Courses)[number]) => ({
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: `${course.name.category} ${course.name.level}コース`,
  description: `${course.summary}${course.details}`,
  url: `${siteUrl}/school/${course.slug}/`,
  image: `${siteUrl}/image/school/${course.thumbnail}`,
  inLanguage: 'ja',
  audience: {
    '@type': 'Audience',
    audienceType: course.target,
  },
  provider: {
    '@type': 'EducationalOrganization',
    '@id': schoolId,
    name: 'Re:ProS',
    url: `${siteUrl}/school/`,
  },
  offers: {
    '@type': 'Offer',
    category: 'Subscription',
    price: course.price.tuition,
    priceCurrency: 'JPY',
    description: `受講料は月額（税込）。別途、教材費${course.price.materials.toLocaleString()}円/月、入会時に入会費${course.price.admission.toLocaleString()}円が必要です。`,
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: course.price.tuition,
      priceCurrency: 'JPY',
      unitCode: 'MON',
      valueAddedTaxIncluded: true,
    },
  },
});

export const createBreadcrumbData = (
  items: { name: string; path: string }[],
) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: `${siteUrl}${item.path}`,
  })),
});
