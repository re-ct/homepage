'use client';
import React from 'react';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import { Box, Typography } from '@mui/material';
import { usePathname } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { createBreadcrumbData } from '@/lib/const/StructuredData';

type TBreadCrumbProps = {
  titles?: string[];
};

const sxStyles = {
  wrap: {
    borderTop: 'solid 1px #E7E7E7',
    textAlign: 'center',
    width: '100%',
    '& > nav': {
      maxWidth: '932px',
      overflowX: 'scroll',
      margin: '0 auto',
      '&::-webkit-scrollbar': {
        display: 'none', // スクロールバーを非表示
      },
    },
    '& > nav > ol': {
      flexWrap: 'nowrap',
      width: 'max-content',
      padding: '18px 16px',
    },
  },
};

const BreadcrumbNavigation: React.FC<TBreadCrumbProps> = ({
  titles,
}: TBreadCrumbProps) => {
  const paths = usePathname();
  const pathNames = paths.split('/').filter((path) => path);
  const breadcrumbItems = [
    { name: '株式会社レクト', path: '/' },
    ...pathNames.map((link, index) => ({
      name: titles?.[index] ?? link,
      path: `/${pathNames.slice(0, index + 1).join('/')}/`,
    })),
  ];

  return (
    <Box component="section" sx={sxStyles.wrap}>
      {pathNames.length > 0 && (
        <JsonLd data={createBreadcrumbData(breadcrumbItems)} />
      )}
      <Breadcrumbs aria-label="breadcrumb" separator="›" sx={{ my: 2, mx: 2 }}>
        <Link
          key="link-home"
          underline="hover"
          color="inherit"
          href="/"
          sx={{ fontSize: '14px' }}
        >
          株式会社レクト
        </Link>
        {pathNames.map((link, index) => {
          const href = `/${pathNames.slice(0, index + 1).join('/')}/`;
          const title = titles ? titles[index] : link;
          return pathNames.length - 1 === index ? (
            <Typography
              key={`link-${index}`}
              color="text.primary"
              sx={{ fontSize: '14px' }}
            >
              {title}
            </Typography>
          ) : (
            <Link
              key={`link-${index}`}
              underline="hover"
              color="inherit"
              href={href}
              sx={{ fontSize: '14px' }}
            >
              {title}
            </Link>
          );
        })}
      </Breadcrumbs>
    </Box>
  );
};

export default BreadcrumbNavigation;
