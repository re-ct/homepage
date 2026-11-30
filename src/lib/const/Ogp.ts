import type { Metadata } from 'next';

const images = {
  corporate: 'ogp_corporate.png',
  repros: 'ogp_repros.png',
};

export function createOpenGraph(
  path?: string,
  brand: keyof typeof images = 'corporate',
): Metadata['openGraph'] {
  return {
    images: [`/image/${images[brand]}`],
    type: 'website',
    url: path,
  };
}
