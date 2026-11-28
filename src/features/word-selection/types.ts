/** One piece of a text: plain words, or an expression the learner can select. */
export type PassageSegment = {
  text: string;
  /** Set when this piece can be selected; points to its meaning. */
  meaningId?: string;
};

/** A text the learner is reading, split into segments. */
export type LearningText = {
  title: string;
  segments: PassageSegment[];
};
