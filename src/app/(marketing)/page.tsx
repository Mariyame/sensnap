import { FinalCta, Hero, HowItWorks, InsideResult, WhyContext } from '@/features/landing';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata = createPageMetadata({
  title: 'Snap a page. Get the sense.',
  description:
    'Snap a photo of a page or paste a text, select a word or idiom, and get the one meaning it has in that sentence, with an example, an illustration, audio and a short video.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <WhyContext />
      <InsideResult />
      <FinalCta />
    </>
  );
}
