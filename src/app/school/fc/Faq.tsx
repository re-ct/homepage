import { Box, Typography } from '@mui/material';
import { commonSxStyles } from '../components/Style';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import FadeInOnView from '../../../components/FadeInOnView';
import JsonLd from '@/components/JsonLd';
import { createFaqData } from '@/lib/const/StructuredData';
import { fcPlan, formatFcFeeInManYen } from '@/lib/const/Prices';

// answer の \n は、画面では改行として表示される
const faqGroups = [
  {
    id: 'joining',
    heading: '費用・加盟条件',
    items: [
      {
        id: 'panel9',
        question: '加盟にはどのくらいの費用がかかりますか？',
        answer:
          `初期費用が${formatFcFeeInManYen(fcPlan.initialFee)}（税抜）、ロイヤリティが月額${formatFcFeeInManYen(fcPlan.monthlyRoyalty)}（税抜）です。ロイヤリティは生徒数が増えても変わりません。\nこのほか、開校場所、PCやタブレット、インターネット環境、集客にかかる費用はオーナー様のご負担となります。`,
      },
      {
        id: 'panel11',
        question: 'どの地域でも加盟できますか？',
        answer:
          'はい、全国で加盟いただけます。\n説明会と面談はオンラインでも可能です。',
      },
      {
        id: 'panel12',
        question: '法人でも加盟できますか？',
        answer: 'はい、個人・法人を問わず加盟いただけます。',
      },
      {
        id: 'panel13',
        question: '運営中の学習塾などに併設できますか？',
        answer:
          'はい、可能です。\n授業料や教室の稼働時間はオーナー様に決めていただけるので、今の教室の空き時間を使って開講できます。',
      },
      {
        id: 'panel8',
        question: '教室を閉鎖（廃業）する場合、違約金などは発生しますか？',
        answer:
          `いいえ、万が一運営が困難になった場合も、違約金なしで閉鎖が可能です。\nただし、最低契約期間として${fcPlan.minimumContractMonths}ヶ月間の運営を定めております。`,
      },
    ],
  },
  {
    id: 'teaching',
    heading: '必要な知識・教材',
    items: [
      {
        id: 'panel10',
        question: 'プログラミング未経験でも加盟できますか？',
        answer:
          'はい、可能です。\n授業は本部が提供する教材に沿って進めるため、特別な指導スキルは必要ありません。',
      },
      {
        id: 'panel1',
        question: 'コンピューターの知識はどれくらい必要ですか？',
        answer:
          'パソコンの基本的な操作（電源の入れ方、マウスやキーボードの操作、インターネット接続など）ができれば問題ありません。',
      },
      {
        id: 'panel3',
        question:
          '講師として指導するにあたり、教員免許や特別な資格は必要ですか？',
        answer:
          '特別な免許や資格は一切必要ありません。\n教育業界未経験の方でも安心してスタートできるよう、指導マニュアルとサポート体制を整えています。',
      },
      {
        id: 'panel14',
        question: 'どのようなコースを開講できますか？',
        answer:
          '小学生〜高校生を対象に、ScratchコースとRobloxコースを開講できます。\nどちらか一方だけでも、両方でも構いません。',
      },
      {
        id: 'panel2',
        question:
          'カリキュラム以外のプログラミング言語を教える必要はありますか？',
        answer:
          'いいえ、必要ありません。\n将来的にさらに高度な言語を希望される生徒様には、本部から適切な学習方法をご案内いたします。',
      },
    ],
  },
  {
    id: 'operation',
    heading: '開校準備・運営',
    items: [
      {
        id: 'panel7',
        question: '開校に必要な設備（PCなど）は、自分で用意するのですか？',
        answer:
          'はい、開校場所（自宅やレンタルスペースなど）と、生徒の人数に応じた PCやタブレット、インターネット環境をご用意いただきます。',
      },
      {
        id: 'panel6',
        question: '生徒の集客はどのように行うのですか？',
        answer: '生徒の集客活動は、オーナー様ご自身で行っていただきます。',
      },
      {
        id: 'panel5',
        question: '副業でやる場合、時間はどのくらい確保すべきですか？',
        answer:
          '週末の数時間（例えば土曜の午後のみなど）から開講が可能です。\n開講前のみ、教材・指導マニュアルを確認する時間が必要となります。',
      },
      {
        id: 'panel4',
        question:
          '教室運営中、技術的なトラブルが発生した場合、本部に相談できますか？',
        answer:
          'はい、教材に関するトラブル・システム上の疑問などは、電話やチャットで本部スタッフが対応いたします。',
      },
    ],
  },
];

const sxStyles = {
  section: {
    width: '100%',
    backgroundColor: commonSxStyles.color.white,
    pt: 10,
    pb: 10,
  },
  sectionWrap: {
    maxWidth: '948px',
    px: '24px',
    mx: 'auto',
    pt: '120px',
    mt: '-120px',
    '@media screen and (max-width:768px)': {
      maxWidth: '100%',
    },
  },
  group: {
    '& + &': {
      mt: 6,
    },
  },
  groupHeading: {
    color: commonSxStyles.color.primary[900],
  },
  accordion: {
    border: 'solid 2px #F0F0F0',
    borderRadius: '8px',
    boxShadow: 'none',
    marginTop: 2,
    backgroundColor: commonSxStyles.color.white,
    '&:first-child': {
      borderRadius: '8px',
    },
    '&:last-child': {
      borderRadius: '8px',
    },
    '&.Mui-expanded:first-of-type': {
      marginTop: 2,
    },
    '&:before': {
      content: 'none',
    },
  },
  accordionSummary: {
    fontWeight: 'bold',
    textAlign: 'left',
    fontSize: '16px',
    backgroundColor: commonSxStyles.color.white,
    transition: 'filter 0.3s linear',
    '&:hover': {
      filter: 'brightness(0.95)',
    },
    '& > span': {
      my: '20px',
    },
  },
  accordionSummaryText: {
    backgroundColor: '#24285B',
    color: '#fff',
    borderRadius: '50%',
    width: '26px',
    height: '26px',
    minWidth: '26px',
    minHeight: '26px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    mr: 2,
    fontSize: '16px',
    fontWeight: 'bold',
    fontFamily: 'Arial,sans-serif',
  },
  accordionDetails: {
    textAlign: 'left',
    fontSize: '14px',
    lineHeight: '1.7',
    whiteSpace: 'pre-line',
  },
  wrap: {
    mt: 6,
    width: '100%',
    maxWidth: '900px',
    mx: 'auto',
    '@media screen and (max-width:450px)': {
      width: '100%',
    },
  },
};

const Faq = () => {
  return (
    <Box sx={sxStyles.section}>
      <JsonLd data={createFaqData(faqGroups.flatMap((group) => group.items))} />
      <FadeInOnView>
        <Box sx={sxStyles.sectionWrap} id="faq">
          <Typography
            variant="h2"
            component="h2"
            sx={[
              {
                color: commonSxStyles.color.black,
                textAlign: 'center',
                '& > br': {
                  display: 'none',
                  '@media screen and (max-width:450px)': {
                    display: 'block',
                  },
                },
              },
              commonSxStyles.typography.heading2,
            ]}
          >
            よくある質問
          </Typography>
          <Box sx={sxStyles.wrap}>
            {faqGroups.map((group) => (
              <Box key={group.id} sx={sxStyles.group}>
                <Typography
                  variant="h3"
                  component="h3"
                  sx={[
                    sxStyles.groupHeading,
                    commonSxStyles.typography.heading3,
                  ]}
                >
                  {group.heading}
                </Typography>
                <Box>
                  {group.items.map((item) => (
                    <Accordion
                      key={item.id}
                      disableGutters
                      sx={sxStyles.accordion}
                      slotProps={{ heading: { component: 'h4' } }}
                    >
                      <AccordionSummary
                        expandIcon={
                          <ExpandMoreIcon sx={{ color: '#24285B' }} />
                        }
                        aria-controls={`${item.id}-content`}
                        id={`${item.id}-header`}
                        sx={sxStyles.accordionSummary}
                      >
                        <Typography
                          sx={sxStyles.accordionSummaryText}
                          component="span"
                        >
                          Q
                        </Typography>
                        {item.question}
                      </AccordionSummary>
                      <AccordionDetails sx={sxStyles.accordionDetails}>
                        {item.answer}
                      </AccordionDetails>
                    </Accordion>
                  ))}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </FadeInOnView>
    </Box>
  );
};

export default Faq;
