import { createOpenGraph } from '@/lib/const/Ogp';
import '../../globals.css';
import Box from '@mui/material/Box';
import CourseDetail from './CourseDetail';
import CourseOtherList from './CourseOtherList';
import Contact from '../Contact';
import Instagram from '../Instagram';
import { Courses } from '../../../lib/const/Courses';
import { notFound } from 'next/navigation';
import BreadcrumbsNavigation from '../../BreadcrumbsNavigation';
import { schoolTopTitle } from '@/lib/const/BreadCrumbTitle';
import JsonLd from '@/components/JsonLd';
import { createCourseData } from '@/lib/const/StructuredData';

export async function generateStaticParams() {
  return Courses.map((course) => ({
    courseSlug: `${course.slug}`,
  }));
}

export async function generateMetadata({ params }: CoursePageProps) {
  const { courseSlug } = await params;
  const course = Courses.find((course) => course.slug === courseSlug);

  if (!course) {
    return {
      title:
        'コースが見つかりません | プログラミングを学ぶならRe:ProS(レプロス)',
    };
  }

  return {
    openGraph: createOpenGraph(
      `/school/${encodeURIComponent(courseSlug)}/`,
      'repros',
    ),
    title: `${course.name.category} ${course.name.level}コース | プログラミングを学ぶならRe:ProS(レプロス)`,
    description: `豊川市のプログラミング教室Re:ProSの${course.name.category} ${course.name.level}コース。対象は${course.target}、${course.sessionCount}・${course.duration}、受講料は月${course.price.tuition.toLocaleString()}円（税込、教材費・入会金別）。`,
    robots: 'index,follow',
    alternates: {
      canonical: `https://re-ct.co.jp/school/${course.slug}/`,
    },
  };
}

interface CoursePageProps {
  params: Promise<{
    courseSlug: string;
    name: {
      category: string;
      level: string;
    };
  }>;
}

const CoursePage: React.FC<CoursePageProps> = async ({
  params,
}: CoursePageProps) => {
  const { courseSlug } = await params;
  const course = Courses.find((course) => `${course.slug}` === courseSlug);
  const unreleasedCourses = Courses.filter(
    (course) => `${course.slug}` !== courseSlug,
  );

  if (!course) {
    return notFound();
  }

  const breadcrumbTitles = [
    ...schoolTopTitle,
    `${course.name.category} ${course.name.level}コース`,
  ];

  return (
    <main style={{ scrollMarginTop: '80px' }}>
      <JsonLd data={createCourseData(course)} />
      <Box
        component="section"
        sx={{
          textAlign: 'center',
          mx: 'auto',
        }}
      >
        <CourseDetail course={course} />
        <CourseOtherList unreleasedCourses={unreleasedCourses} />
        <Contact />
        <Instagram />
        <BreadcrumbsNavigation titles={breadcrumbTitles} />
      </Box>
    </main>
  );
};

export default CoursePage;
