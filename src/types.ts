export interface StudentProfile {
  fullName: string;
  classroom: string;
  studentNumber: string;
}

export interface LearningObjectives {
  knowledge: string;
  process: string;
  attitude: string;
}

export type DiagramId =
  | 'historical-reconstruction'
  | 'five-steps-flow'
  | 'criticism-lab'
  | 'evidence-taxonomy'
  | 'evidence-loss-and-perspective'
  | 'repositories-map'
  | 'rama6-project-blueprint';

export interface AccordionItem {
  id: string;
  title: string;
  summary?: string;
  body: string;
}

export interface TabItem {
  id: string;
  label: string;
  title: string;
  body: string;
  highlights?: string[];
}

export interface CarouselCardItem {
  id: string;
  kicker: string;
  title: string;
  description: string;
  note?: string;
}

export type ContentBlock =
  | {
      type: 'prose';
      title?: string;
      paragraphs: string[];
      callout?: {
        label: string;
        text: string;
      };
    }
  | {
      type: 'accordion';
      heading: string;
      instruction?: string;
      items: AccordionItem[];
    }
  | {
      type: 'tabs';
      heading: string;
      tabs: TabItem[];
    }
  | {
      type: 'carousel';
      heading: string;
      cards: CarouselCardItem[];
    }
  | {
      type: 'diagram';
      diagramId: DiagramId;
      caption: string;
    };

export type CheckpointActivity =
  | {
      id: string;
      type: 'think';
      prompt: string;
      hint: string;
      modelAnswer: string;
    }
  | {
      id: string;
      type: 'mcq';
      prompt: string;
      options: string[];
      correctIndex: number;
      explanation: string;
    }
  | {
      id: string;
      type: 'truefalse';
      prompt: string;
      correctAnswer: boolean;
      explanation: string;
    }
  | {
      id: string;
      type: 'fill';
      prompt: string;
      beforeBlank: string;
      afterBlank: string;
      wordBank: string[];
      correctWord: string;
      explanation: string;
    }
  | {
      id: string;
      type: 'match';
      prompt: string;
      pairs: {
        id: string;
        left: string;
        right: string;
      }[];
      explanation: string;
    };

export interface LessonStep {
  id: string;
  stepNumber: number;
  title: string;
  subtitle: string;
  audioText: string;
  blocks: ContentBlock[];
  checkpoint?: CheckpointActivity;
}

export interface FlashCardItem {
  id: string;
  frontLabel: string;
  frontTitle: string;
  backContent: string;
  example?: string;
}

export interface GradedQuizQuestion {
  id: string;
  objectiveTag: 'K' | 'P' | 'A';
  question: string;
  options: [string, string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface TopicModule {
  id: string;
  branchNumber: string;
  parentBranchId: '1' | '2' | '3' | '4';
  title: string;
  shortTitle: string;
  description: string;
  estimatedMinutes: number;
  objectives: LearningObjectives;
  steps: LessonStep[];
  flashCards: FlashCardItem[];
  gradedQuiz: GradedQuizQuestion[];
}

export interface QuizResultRecord {
  topicId: string;
  topicTitle: string;
  score: number;
  total: number;
  percentage: number;
  completedAt: string;
  locked: boolean;
  objectiveBreakdown: {
    K: { correct: number; total: number };
    P: { correct: number; total: number };
    A: { correct: number; total: number };
  };
}
