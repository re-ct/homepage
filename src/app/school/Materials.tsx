'use client';
import headingMaterialsImg from '../../../public/image/school/heading_materials.png';
import bookBronze from '../../../public/image/school/thumbnail_book_1.webp';
import bookSilver from '../../../public/image/school/thumbnail_book_2.webp';
import { CommonLink } from '../../components/CommonLink';
import { Box, Typography, Container, Button } from '@mui/material';
import {
  PlayCircle,
  Check,
  KeyboardArrowLeft,
  KeyboardArrowRight,
} from '@mui/icons-material';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Navigation } from 'swiper/modules';
import 'swiper/css/navigation';

const sxStyles = {
  heading: {
    marginInline: '24px',
    '& > img': {
      width: '278px',
      height: 'auto',
    },
    '@media screen and (max-width:450px)': {
      '& > img': {
        maxWidth: '222px',
        width: '100%',
      },
    },
  },
  listItemBox: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0px 0px 5px rgba(34, 106, 170, 0.1)',
    padding: '12px 12px 24px 12px',
    height: '100%',
    '&:hover': {
      opacity: 0.8,
      backgroundColor: '#fff',
    },
  },
  textContent: {
    p: 0,
    mt: 2,
    textAlign: 'left',
  },
  title: {
    fontWeight: 'bold',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: 2,
    letterSpacing: '0.5px',
    lineHeight: '1.5',
    color: '#333',
  },
  text: {
    mt: 1,
    fontSize: '12px',
    letterSpacing: '0.1px',
    lineHeight: '1.5',
    color: '#333',
  },
  textLink: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#333',
    display: 'inline-flex',
    flexShrink: 0,
    padding: '4px 16px',
    border: 'solid 1px #333',
    borderRadius: 60,
    background: '#fff',
    textTransform: 'none',
    '&:hover': {
      bgcolor: 'rgba(0,0,0,0.1)',
    },
  },
  seeAllPc: {
    '@media screen and (max-width:768px)': {
      display: 'none',
    },
  },
  seeAllSp: {
    display: 'none',
    '@media screen and (max-width:768px)': {
      display: 'block',
      mt: 4,
      paddingInline: '24px',
    },
  },
  listBox: {
    mt: 2,
    p: '0 !important',
    maxWidth: '100%',
    overflowX: 'auto',
    '&::-webkit-scrollbar': {
      display: 'none',
    },
    '& > .swiper': {
      '@media screen and (max-width:768px)': {
        px: '20px',
      },
    },
    '.swiper-slide': {
      height: 'auto',
      '@media screen and (max-width:768px)': {
        minWidth: '300px',
        maxWidth: '300px',
      },
    },
  },
  wrap: {
    maxWidth: '848px',
    paddingInline: '24px',
    marginInline: 'auto',
    '@media screen and (max-width: 768px)': {
      paddingInline: 0,
    },
  },
  section: {
    mt: 5,
    '& + &': {
      mt: 6,
    },
  },
  subHeading: {
    fontSize: '24px',
    fontWeight: 'bold',
    textAlign: 'left',
    '@media screen and (max-width: 768px)': {
      paddingInline: '24px',
    },
  },
  introduction: {
    fontSize: '14px',
    textAlign: 'left',
    mt: 1,
    '@media screen and (max-width: 768px)': {
      paddingInline: '24px',
    },
  },
  bookGroup: {
    textAlign: 'left',
    '@media screen and (max-width: 768px)': {
      paddingInline: '24px',
    },
  },
  bookGroupHeading: {
    fontSize: '18px',
    fontWeight: 'bold',
  },
  bookGroupIntro: {
    fontSize: '14px',
    mt: 1,
  },
  bookInfo: {
    mt: 3,
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0px 0px 5px rgba(34, 106, 170, 0.1)',
    padding: '28px 24px 32px 24px',
    '@media screen and (max-width: 768px)': {
      padding: '28px 16px 32px 16px',
    },
  },
  bookTitle: {
    fontSize: '17px',
    fontWeight: 'bold',
  },
  bookDetails: {
    fontSize: '12px',
    mt: '12px',
    '& + &': {
      mt: '4px',
    },
  },
  bookPoints: {
    fontSize: '12px',
    mt: '4px',
    mb: 0,
    p: 0,
    listStyle: 'none',
    display: 'flex',
    flexWrap: 'wrap',
    columnGap: '16px',
    '& > li': {
      display: 'flex',
      alignItems: 'center',
      columnGap: '4px',
    },
    '& svg': {
      fontSize: '14px',
      color: '#24285B',
      flexShrink: 0,
    },
    '@media screen and (max-width: 768px)': {
      display: 'block',
    },
  },
  bookWrap: {
    mt: 3,
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '24px',
    '@media screen and (max-width:450px)': {
      gridTemplateColumns: '1fr',
      gap: '16px',
    },
    '& > div': {
      display: 'flex',
      alignItems: 'center',
      columnGap: '16px',
    },
    '& > div > img': {
      width: '120px',
      height: 'auto',
      flexShrink: 0,
      boxShadow: '0px 0px 4px rgba(34, 106, 170, 0.2)',
    },
  },
  bookItemText: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    rowGap: '12px',
  },
  bookItemHeading: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#333',
    lineHeight: 1.5,
    display: 'flex',
    alignItems: 'center',
    '& > img': {
      width: '28px',
      height: '28px',
      marginRight: '6px',
    },
  },
  bookItemName: {
    fontSize: '18px',
  },
  bookItemDescription: {
    fontSize: '12px',
    color: '#333',
  },
  bookGrade: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#333',
    lineHeight: 1,
    whiteSpace: 'nowrap',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 1,
    padding: '8px 16px',
    border: 'solid 1px #333',
    borderRadius: 60,
    background: '#fff',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    '&:hover': {
      bgcolor: 'rgba(0,0,0,0.1)',
    },
    '& > svg': {
      display: 'block',
      flexShrink: 0,
    },
  },
  menu: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    columnGap: 2,
  },
  menuIcon: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 1,
    '& .custom-prev-button, & .custom-next-button': {
      aspectRatio: '1/1',
      padding: '6px',
      color: 'rgb(93, 93, 93)',
      borderRadius: '100px',
      border: 'solid 1px #5D5D5D',
      transition: 'filter 0.3s ease-out',
      display: 'flex',
      background: '#f7f7f7',
      cursor: 'pointer',
      '@media screen and (max-width:768px)': {
        display: 'none',
      },
      '&:hover': {
        filter: 'brightness(0.95)',
      },
      '&.swiper-button-disabled': {
        opacity: 1,
        background: 'transparent',
        border: 'solid 1px #CCCCCC',
        color: '#CCCCCC',
        cursor: 'not-allowed',
      },
    },
  },
};

type Movie = {
  id: string;
  title: string;
  summary: string;
  href: string;
  img: string;
};

const movieList: Movie[] = [
  {
    id: 'movie1',
    title:
      'Scratch(スクラッチ)でシューティングゲームを作ろう！【超入門】初心者でもバッチリ！',
    summary:
      'プログラミング初心者でもわかりやすく丁寧に解説！Scratch(スクラッチ)を通してプログラミングの基礎的な技術を身につけましょう！',
    href: 'https://www.udemy.com/course/scratch-shooting/?referralCode=51442CE63543EE22D9A6',
    img: 'thumbnail_movie_scratch_shooting.png',
  },
  {
    id: 'movie2',
    title:
      'Scratch(スクラッチ)でアクションゲームを作ろう！【超入門】初心者でもバッチリ！',
    summary:
      'みんな大好きアクションゲームをScratch(スクラッチ)で作ってみよう！移動や攻撃、HPなどゲームに作りに役立つプログラミング方法を身につけましょう！',
    href: 'https://www.udemy.com/course/scratch-action/?referralCode=2B01C00B12BC9D6CD65A',
    img: 'thumbnail_movie_scratch_action.png',
  },
  {
    id: 'movie3',
    title:
      'Scratch(スクラッチ)でタイムアタックゲームを作ろう！【超入門】初心者でもバッチリ！',
    summary:
      '車を操作して最速タイムを目指すタイムアタックゲームをScratch(スクラッチ)で作ってみよう！条件分岐や変数、クローンといったScratchでよく使うコードブロックの使い方をマスターしよう！',
    href: 'https://www.udemy.com/course/scratch-race/?referralCode=38B9499821BEDA5C47E3',
    img: 'thumbnail_movie_scratch_race.png',
  },
];

const MOVIE_SLIDE_THRESHOLD = 3;

type Book = {
  id: string;
  name: string;
  level: string;
  icon: string;
  description?: string;
  href: string;
  img: string;
  gaLabel: string;
};

const bookList: Book[] = [
  {
    id: 'bronze',
    name: 'Bronze',
    level: '3級',
    icon: 'image_achievement_list_bronze',
    description:
      '「条件分岐」「繰り返し」「変数」など、ブロンズ級で必須の考え方をしっかり定着させます。',
    href: 'https://amzn.asia/d/09sHtK7E',
    img: bookBronze.src,
    gaLabel: 'school_exambook_link',
  },
  {
    id: 'silver',
    name: 'Silver',
    level: '2級',
    icon: 'image_achievement_list_silver',
    description:
      '複数の条件を組み合わせた判定などを学ぶほか、プログラムの修正問題にも挑戦します。',
    href: 'https://amzn.asia/d/00ECqemL',
    img: bookSilver.src,
    gaLabel: 'school_exambook_silver_link',
  },
];

const Movies = () => {
  const seeAllButton = (
    <Button
      variant="text"
      href="https://www.udemy.com/user/ling-mu-you-ji-28/"
      target="_blank"
      rel="noopener noreferrer"
      endIcon={<PlayCircle />}
      sx={sxStyles.textLink}
    >
      すべて見る
    </Button>
  );
  return (
    <Box sx={{ pt: 7, pb: 10, bgcolor: '#F5F5F5' }}>
      <Box sx={sxStyles.wrap}>
        <Typography variant="h2" sx={sxStyles.heading}>
          <img
            src={headingMaterialsImg.src}
            alt="オリジナル教材"
            width="556"
            height="106"
          />
        </Typography>
        <Box component="section" sx={sxStyles.section}>
          <Box sx={sxStyles.menu}>
            <Box>
              <Typography variant="h3" sx={sxStyles.subHeading}>
                動画
              </Typography>
              <Typography variant="body2" sx={sxStyles.introduction}>
                楽しいゲームを題材に独自の教材をお届けしています！
              </Typography>
            </Box>
            <Box sx={sxStyles.menuIcon}>
              <Box sx={sxStyles.seeAllPc}>{seeAllButton}</Box>
              {movieList.length > MOVIE_SLIDE_THRESHOLD && (
                <>
                  <Box className="custom-prev-button">
                    <KeyboardArrowLeft />
                  </Box>
                  <Box className="custom-next-button">
                    <KeyboardArrowRight />
                  </Box>
                </>
              )}
            </Box>
          </Box>
          <Container sx={sxStyles.listBox}>
            <Swiper
              spaceBetween={12}
              slidesPerView={'auto'}
              navigation={
                movieList.length > MOVIE_SLIDE_THRESHOLD
                  ? {
                      prevEl: '.custom-prev-button',
                      nextEl: '.custom-next-button',
                    }
                  : false
              }
              modules={[Navigation]}
              breakpoints={{
                1040: {
                  slidesPerView: 3,
                },
                769: {
                  slidesPerView: 2,
                },
              }}
            >
              {movieList.map((item) => (
                <SwiperSlide key={item.id}>
                  <CommonLink
                    link={{
                      href: item.href,
                      external: true,
                    }}
                    gaLabel={`school_${item.id}_link`}
                  >
                    <Box sx={sxStyles.listItemBox}>
                      <img
                        width="536"
                        height="302"
                        src={`../../../image/school/${item.img}`}
                        alt={item.title}
                        style={{
                          maxWidth: '100%',
                          height: 'auto',
                          borderRadius: 4,
                        }}
                      />
                      <Box sx={sxStyles.textContent}>
                        <Typography variant="body1" sx={sxStyles.title}>
                          {item.title}
                        </Typography>
                        <Typography variant="body2" sx={sxStyles.text}>
                          {item.summary}
                        </Typography>
                      </Box>
                    </Box>
                  </CommonLink>
                </SwiperSlide>
              ))}
            </Swiper>
          </Container>
          <Box sx={sxStyles.seeAllSp}>{seeAllButton}</Box>
        </Box>
        <Box component="section" sx={sxStyles.section}>
          <Typography variant="h3" sx={sxStyles.subHeading}>
            書籍
          </Typography>
          <Box sx={sxStyles.bookGroup}>
            <Typography sx={sxStyles.bookGroupIntro}>
              ジュニア・プログラミング検定の合格を目指す方のために、対策模擬問題集を制作・販売しています！
            </Typography>
            <Box sx={sxStyles.bookInfo}>
              <Typography variant="h5" sx={sxStyles.bookTitle}>
                ジュニアプログラミング検定 Scratch部門 Ver3.0 模擬問題集
              </Typography>
              <Typography sx={sxStyles.bookDetails}>
                Re:ProSオリジナル！ジュニア・プログラミング検定の出題傾向を分析したオリジナル問題集です。
              </Typography>
              <Typography component="ul" sx={sxStyles.bookPoints}>
                {[
                  '本番を想定した5つの模擬問題を収録',
                  'すべて解説つき・模範回答あり',
                  '記述対策（説明文の書き方）にも対応',
                ].map((point) => (
                  <li key={point}>
                    <Check />
                    {point}
                  </li>
                ))}
              </Typography>
              <Box sx={sxStyles.bookWrap}>
                {bookList.map((item) => (
                  <Box key={item.id}>
                    <img
                      src={item.img}
                      alt={`ジュニアプログラミング検定 Scratch部門 Ver3.0 ${item.name}(${item.level}) 模擬問題集`}
                      width="600"
                      height="850"
                    />
                    <Box sx={sxStyles.bookItemText}>
                      <Typography variant="h6" sx={sxStyles.bookItemHeading}>
                        <img
                          src={`../../../image/school/${item.icon}.svg`}
                          alt=""
                          width="32"
                          height="32"
                        />
                        <span>
                          <Box component="span" sx={sxStyles.bookItemName}>
                            {item.name}
                          </Box>
                          （{item.level}）
                        </span>
                      </Typography>
                      {item.description && (
                        <Typography sx={sxStyles.bookItemDescription}>
                          {item.description}
                        </Typography>
                      )}
                      <CommonLink
                        link={{
                          href: item.href,
                          external: true,
                        }}
                        gaLabel={item.gaLabel}
                      >
                        <Typography component="span" sx={sxStyles.bookGrade}>
                          詳細
                          <PlayCircle sx={{ fontSize: '16px' }} />
                        </Typography>
                      </CommonLink>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Movies;
