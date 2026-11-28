import type { LearningText } from '@/features/word-selection/types';

import type { Meaning } from '../types';

/**
 * Example story used on /learn/example until the meaning API exists.
 * Its shape is what the LLM will later return for any text.
 */
export type DemoStory = LearningText & {
  initialMeaningId: string;
  meanings: Record<string, Meaning>;
};

export const demoStory: DemoStory = {
  title: 'A short story',
  initialMeaningId: 'pitch',
  segments: [
    { text: 'Sara spent all night polishing her ' },
    { text: 'pitch', meaningId: 'pitch' },
    { text: ' for the new client. The next morning, the deal ' },
    { text: 'fell through', meaningId: 'fell-through' },
    { text: '. She tried to ' },
    { text: 'keep her chin up', meaningId: 'chin-up' },
    { text: ', but deep down she knew she had ' },
    { text: 'bitten off more than she could chew', meaningId: 'bite-off' },
    { text: '.' },
  ],
  meanings: {
    pitch: {
      id: 'pitch',
      term: 'pitch',
      type: 'noun',
      base: '/pɪtʃ/ · business English',
      meaning:
        'A short talk or presentation that tries to persuade someone to buy, invest or agree.',
      simple: 'Sara prepared what she would say to convince the new client to work with her.',
      example: 'Our pitch was only five minutes, but the investors loved it.',
      illustration: 'pitch',
      caption: 'Presenting an idea to win someone over',
      clues: ['polishing', 'new client', 'the deal'],
      notThis: 'A sports field, how high a sound is, or a throw in baseball.',
      audio: [
        {
          source: 'Podcast · Startup stories',
          line: 'We had ninety seconds to make our pitch, so we rehearsed it twenty times.',
          duration: '0:08',
        },
        {
          source: 'Phone call · Work',
          line: 'Can you send me your pitch before Thursday’s meeting?',
          duration: '0:05',
        },
        {
          source: 'Radio ad · Training',
          line: 'Learn to turn a nervous pitch into a confident one.',
          duration: '0:06',
        },
      ],
      video: {
        title: 'The elevator pitch',
        duration: '0:30',
        shots: [
          {
            time: '0:00',
            scene: 'A lift in an office building. Lina steps in beside the director.',
            line: 'Lina (to herself): Thirty seconds. Now or never.',
          },
          {
            time: '0:10',
            scene: 'She turns to him with a smile.',
            line: 'Lina: Can I give you a quick pitch for my app idea?',
          },
          {
            time: '0:22',
            scene: 'The doors open. He hands her his card.',
            line: 'Director: Great pitch. Send me the details.',
          },
        ],
      },
    },
    'fell-through': {
      id: 'fell-through',
      term: 'fell through',
      type: 'phrasal verb',
      base: 'Base form: fall through',
      meaning: 'Failed to happen; was cancelled before it was completed.',
      simple: 'The agreement with the client did not happen in the end.',
      example: 'We were going to buy the house, but the sale fell through.',
      illustration: 'fell-through',
      caption: 'The deal drops through the gap and never arrives',
      clues: ['the deal', 'the next morning'],
      notThis: 'Literally falling through a hole or a floor.',
      audio: [
        {
          source: 'News · Property',
          line: 'The sale of the old stadium fell through after the buyer withdrew.',
          duration: '0:07',
        },
        {
          source: 'Voice message · Friend',
          line: 'Sorry, our weekend plans fell through. The hotel cancelled.',
          duration: '0:06',
        },
        {
          source: 'Interview · Sport',
          line: 'The transfer fell through at the very last minute.',
          duration: '0:05',
        },
      ],
      video: {
        title: 'The cancelled trip',
        duration: '0:28',
        shots: [
          {
            time: '0:00',
            scene: 'Two friends pack their suitcases, excited.',
            line: 'Yassine: Marrakech, here we come!',
          },
          {
            time: '0:09',
            scene: 'A phone buzzes: an email from the travel agency.',
            line: 'Yassine: Oh no… they cancelled our booking.',
          },
          {
            time: '0:19',
            scene: 'They sit on the suitcases, disappointed.',
            line: 'Hind: So the trip fell through. Let’s plan another one.',
          },
        ],
      },
    },
    'chin-up': {
      id: 'chin-up',
      term: 'keep her chin up',
      type: 'idiom',
      base: 'Base form: keep your chin up',
      meaning: 'To stay positive and brave when something goes wrong.',
      simple: 'After the bad news, Sara tried not to feel or look defeated.',
      example: 'I know you failed the test, but keep your chin up. You can retake it.',
      illustration: 'chin-up',
      caption: 'Head up, small smile, moving on',
      clues: ['tried to', 'but deep down'],
      notThis: 'Physically lifting your chin.',
      audio: [
        {
          source: 'Podcast · Coaching',
          line: 'Bad days happen. Keep your chin up and try again tomorrow.',
          duration: '0:06',
        },
        {
          source: 'Voice message · Mum',
          line: 'Keep your chin up, sweetheart. One exam doesn’t decide your future.',
          duration: '0:07',
        },
        {
          source: 'Sports commentary',
          line: 'They’re two goals down, but the players are keeping their chins up.',
          duration: '0:06',
        },
      ],
      video: {
        title: 'After the interview',
        duration: '0:26',
        shots: [
          {
            time: '0:00',
            scene: 'Adam walks out of a building, looking down at his phone.',
            line: 'Adam: They chose someone else.',
          },
          {
            time: '0:08',
            scene: 'His friend puts a hand on his shoulder.',
            line: 'Sami: Hey, keep your chin up. There’ll be other jobs.',
          },
          {
            time: '0:18',
            scene: 'Adam lifts his head and smiles a little.',
            line: 'Adam: You’re right. The next one’s mine.',
          },
        ],
      },
    },
    'bite-off': {
      id: 'bite-off',
      term: 'bitten off more than she could chew',
      type: 'idiom',
      base: 'Base form: bite off more than you can chew',
      meaning: 'To take on a task that is too big or too difficult for you.',
      simple: 'Sara realised the project was more than she could handle.',
      example: 'With two jobs and evening classes, Omar had bitten off more than he could chew.',
      illustration: 'bite-off',
      caption: 'A bite far too big for one person',
      clues: ['she knew', 'deep down'],
      notThis: 'Eating too much food.',
      audio: [
        {
          source: 'Podcast · Productivity',
          line: 'I said yes to every project and soon realised I’d bitten off more than I could chew.',
          duration: '0:08',
        },
        {
          source: 'Phone call · Work',
          line: 'Don’t bite off more than you can chew. Take one client at a time.',
          duration: '0:06',
        },
        {
          source: 'Cooking show',
          line: 'A five-course dinner on my first try? I bit off more than I could chew!',
          duration: '0:07',
        },
      ],
      video: {
        title: 'Too many projects',
        duration: '0:32',
        shots: [
          {
            time: '0:00',
            scene: 'A desk covered in sticky notes and three open laptops.',
            line: 'Nora: Three websites in one week. Easy… right?',
          },
          {
            time: '0:11',
            scene: 'Night. She is still working, surrounded by coffee cups.',
            line: 'Nora: I’ve bitten off more than I can chew.',
          },
          {
            time: '0:22',
            scene: 'Morning. She calls a client.',
            line: 'Nora: Could we move your deadline to next month?',
          },
        ],
      },
    },
  },
};
