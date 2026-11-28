import { describe, expect, it } from 'vitest';

import { demoStory } from './demo-story';

describe('demoStory', () => {
  it('starts on a meaning that exists', () => {
    expect(demoStory.meanings[demoStory.initialMeaningId]).toBeDefined();
  });

  it('has a meaning for every selectable segment', () => {
    const selectableIds = demoStory.segments.flatMap((segment) =>
      segment.meaningId ? [segment.meaningId] : [],
    );

    for (const id of selectableIds) {
      expect(demoStory.meanings[id], `missing meaning "${id}"`).toBeDefined();
    }
  });

  it('gives every meaning audio clips and a video with scenes', () => {
    for (const meaning of Object.values(demoStory.meanings)) {
      expect(meaning.audio.length).toBeGreaterThan(0);
      expect(meaning.video.shots.length).toBeGreaterThan(0);
    }
  });
});
