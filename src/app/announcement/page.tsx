import { createOpenGraph } from '@/lib/const/Ogp';
import '../globals.css';
import Box from '@mui/material/Box';
import Post from './Post';
import { Typography } from '@mui/material';
import BreadcrumbsNavigation from '../BreadcrumbsNavigation';
import { announcementTitle } from '@/lib/const/BreadCrumbTitle';

export const metadata = {
  openGraph: createOpenGraph('/announcement/'),
  title: '電子公告 | 株式会社レクト',
  description: '株式会社レクトの電子公告をご覧いただけます。',
  robots: 'index,follow',
  alternates: {
    canonical: 'https://re-ct.co.jp/announcement/',
  },
};

const sxStyles = {
  heading: {
    fontSize: '38px',
    fontWeight: 'bold',
    '@media screen and (max-width:768px)': {
      fontSize: '32px',
    },
  },
};

const Announcement = () => {
  return (
    <main>
      <Box
        component="section"
        sx={{
          maxWidth: '940px',
          mx: 'auto',
          px: '20px',
          pt: '70px',
          pb: '100px',
        }}
      >
        <Typography variant="h1" sx={sxStyles.heading}>
          電子公告
        </Typography>
        <Post />
      </Box>
      <BreadcrumbsNavigation titles={announcementTitle} />
    </main>
  );
};

export default Announcement;
