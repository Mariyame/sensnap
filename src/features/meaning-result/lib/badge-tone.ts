import type { BadgeProps } from '@/components/ui';

import type { ExpressionType } from '../types';

type BadgeTone = NonNullable<BadgeProps['tone']>;

/** Each type of expression keeps the same colour everywhere in the app. */
const toneByType: Record<ExpressionType, BadgeTone> = {
  noun: 'accent',
  'phrasal verb': 'success',
  idiom: 'highlight',
};

export function badgeToneFor(type: ExpressionType): BadgeTone {
  return toneByType[type];
}
