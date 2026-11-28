import { Container, Heading } from '@/components/ui';
import { SourcePicker, StartHelp } from '@/features/text-input';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata = createPageMetadata({
  title: 'Start learning',
  description:
    'Add a text by snapping a photo of a page, uploading a picture, or typing or pasting it, then select the word you want to understand.',
  path: '/learn',
});

export default function LearnPage() {
  return (
    <Container width="narrow" className="flex flex-col gap-8 pt-12 pb-20 sm:pt-14">
      <header className="flex flex-col gap-3">
        <p className="font-medium text-accent">Welcome to Sensnap</p>
        <Heading level={1} size="xl">
          What are you reading today?
        </Heading>
        <p className="text-lg leading-relaxed text-muted">
          Add a text, then select the word or idiom you want to understand. Sensnap explains it in
          this context only.
        </p>
      </header>
      <SourcePicker />
      <StartHelp />
    </Container>
  );
}
