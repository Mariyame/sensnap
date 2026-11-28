import { Container } from '@/components/ui';
import { demoStory, LearnWorkspace } from '@/features/meaning-result';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata = createPageMetadata({
  title: 'Example: meanings in context',
  description:
    'See how Sensnap explains “pitch”, “fell through” and two idioms in one short story, with examples, illustrations, audio and video scenes.',
  path: '/learn/example',
});

export default function LearnExamplePage() {
  return (
    <Container width="wide" className="pt-8 pb-16">
      <LearnWorkspace story={demoStory} />
    </Container>
  );
}
