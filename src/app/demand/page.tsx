import { createOpenGraph } from '@/lib/const/Ogp';
import '../globals.css';
import BreadcrumbsNavigation from '../BreadcrumbsNavigation';
import Contact from './components/Contact';
import { demandTopTitle } from '@/lib/const/BreadCrumbTitle';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { ReactNode } from 'react';
import { CommonLink } from '../../components/CommonLink';
import { commonSxStyles } from './components/Style';
import { ArrowForward } from '@mui/icons-material';
import { contact } from '../../lib/const/Link';
import JsonLd from '@/components/JsonLd';
import { createServiceData } from '@/lib/const/StructuredData';

export const metadata = {
  openGraph: createOpenGraph('/demand/'),
  title: '開発支援事業 | 開発実績多数！株式会社レクト',
  description:
    'Webアプリ開発、生成AIの導入・業務効率化、インタラクティブ広告の制作を行う、株式会社レクトの開発支援事業。バックエンドからフロントエンドまで一貫して対応します。',
  robots: 'index,follow',
  alternates: {
    canonical: 'https://re-ct.co.jp/demand/',
  },
};

type Service = {
  id: string;
  category: string;
  title: string;
  detail: string | ReactNode;
};

const service: Service[] = [
  {
    id: 'development',
    category: 'プロダクト開発支援',
    title: 'Webアプリ開発',
    detail: (
      <>
        Webサービスの機能開発やCMSの構築・カスタマイズなど、
        <br />
        バックエンドからフロントエンドまで一貫した実装を請け負います。
      </>
    ),
  },
  {
    id: 'ai',
    category: 'AI活用・業務改善支援',
    title: '生成AI導入・業務効率化',
    detail: (
      <>
        生成AIを活用した課題解決を支援します。
        <br />
        導入から業務の効率化・自動化まで、業務に合わせたシステムの開発にも対応します。
      </>
    ),
  },
  {
    id: 'ad',
    category: 'デジタルマーケティング開発支援',
    title: 'インタラクティブ広告制作',
    detail: (
      <>
        HTMLを利用した、スワイプやタップなどに応じることができる
        <br />
        インタラクティブ広告を制作します。
      </>
    ),
  },
];

const sxStyles = {
  heading: {
    fontSize: '38px',
    fontWeight: 'bold',
    '@media screen and (max-width:768px)': {
      fontSize: '32px',
    },
  },
  text: {
    fontSize: '14px',
    mt: '8px',
  },
  list: {
    mt: '48px',
    listStyle: 'none',
    'li>a': {
      display: 'grid',
      gridTemplateColumns: '180px 1fr',
      columnGap: '32px',
      alignItems: 'flex-start',
      '@media screen and (max-width:768px)': {
        gridTemplateColumns: '1fr',
        rowGap: '24px',
      },
      '&:hover': {
        '.button': {
          backgroundColor: '#00298A',
          color: '#fff',
        },
      },
    },
    '>li + li': {
      mt: '52px',
    },
  },
  title: {
    fontWeight: 'bold',
    mt: '4px',
  },
  details: {
    mt: '16px',
    '@media screen and (max-width:768px)': {
      br: {
        display: 'none',
      },
    },
  },
  category: {
    fontWeight: 'bold',
    color: commonSxStyles.color.primary,
  },
  button: {
    color: commonSxStyles.color.primary,
    border: 'solid 1px' + commonSxStyles.color.primary,
    borderRadius: '50px',
    padding: '8px 20px',
    width: 'fit-content',
    fontSize: '12px',
    fontWeight: 'bold',
    mt: '16px',
    columnGap: '8px',
    display: 'flex',
    alignItems: 'center',
    transition: 'all 0.3s ease-out',
    '.arrow-icon': {
      fontSize: '14px',
    },
  },
  image: {
    width: '100%',
    aspectRatio: '1/1',
    height: 'auto',
    overflow: 'hidden',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    '@media screen and (max-width:768px)': {
      aspectRatio: '300/150',
      width: '100%',
    },
    '> img': {
      width: '120%',
      height: 'auto',
      '@media screen and (max-width:768px)': {
        width: '100%',
      },
    },
  },
};

const Demand = () => {
  return (
    <main style={{ color: '#000' }}>
      <JsonLd
        data={createServiceData({
          name: '開発支援事業',
          serviceType: '開発支援',
          description: metadata.description,
          path: '/demand/',
        })}
      />
      <Box
        component="section"
        sx={{
          maxWidth: '940px',
          mx: 'auto',
          px: '20px',
          pt: '70px',
          pb: '50px',
        }}
      >
        <Typography variant="h1" sx={sxStyles.heading}>
          開発支援事業
        </Typography>
        <Typography sx={sxStyles.text}>
          私たちの持つITの力で、お客様のあらゆるビジネス課題を解決へと導きます。
        </Typography>
        <Box component="ul" sx={sxStyles.list}>
          {service.map((item) => (
            <Box component="li" key={item.id}>
              <CommonLink
                link={{
                  href: `/demand/${item.id}/`,
                  external: false,
                }}
              >
                <Box sx={sxStyles.image}>
                  <img
                    src={`../../../../image/demand/thumbnail_${item.id}.webp`}
                    width="1026"
                    height="1026"
                  />
                </Box>
                <Box>
                  <Typography
                    sx={[
                      commonSxStyles.typography.normalText,
                      sxStyles.category,
                    ]}
                  >
                    {item.category}
                  </Typography>
                  <Typography
                    sx={[commonSxStyles.typography.heading3, sxStyles.title]}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    sx={[
                      commonSxStyles.typography.normalText,
                      sxStyles.details,
                    ]}
                  >
                    {item.detail}
                  </Typography>
                  <Typography sx={sxStyles.button} className="button">
                    詳細へ
                    <ArrowForward className="arrow-icon" />
                  </Typography>
                </Box>
              </CommonLink>
            </Box>
          ))}
        </Box>
      </Box>
      <Contact url={contact} />
      <BreadcrumbsNavigation titles={demandTopTitle} />
    </main>
  );
};

export default Demand;
