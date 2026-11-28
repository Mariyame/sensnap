export type ExpressionType = 'noun' | 'phrasal verb' | 'idiom';

export type IllustrationId = 'pitch' | 'fell-through' | 'chin-up' | 'bite-off';

/** A short generated audio clip where the expression is used. */
export type AudioClip = {
  source: string;
  line: string;
  /** Length shown to the learner, for example "0:08". */
  duration: string;
};

export type VideoShot = {
  time: string;
  /** What we see in the scene. */
  scene: string;
  /** The line spoken, shown as a subtitle. */
  line: string;
};

/** A short generated video story built around the expression. */
export type VideoScenario = {
  title: string;
  duration: string;
  shots: VideoShot[];
};

/** Everything the result panel shows for one selected expression. */
export type Meaning = {
  id: string;
  term: string;
  type: ExpressionType;
  /** Pronunciation or base form, for example "Base form: fall through". */
  base: string;
  meaning: string;
  simple: string;
  example: string;
  illustration: IllustrationId;
  caption: string;
  clues: string[];
  notThis: string;
  audio: AudioClip[];
  video: VideoScenario;
};
