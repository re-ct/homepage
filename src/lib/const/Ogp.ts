import type { Metadata } from 'next';

const images = {
  corporate: '/image/ogp_corporate.png',
  repros: '/image/ogp_repros.png',
};

export function createOpenGraph(
  path?: string,
  brand: keyof typeof images = 'corporate',
): Metadata['openGraph'] {
  return {
    images: [images[brand]],
    type: 'website',
    url: path,
  };
}
