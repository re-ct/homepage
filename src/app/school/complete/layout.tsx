import { createOpenGraph } from '@/lib/const/Ogp';

export const metadata = {
  openGraph: createOpenGraph('/school/complete/', 'repros'),
  robots: 'noindex,follow',
};

export default function CompleteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
