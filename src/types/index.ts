export interface Module {
  id: string;
  title: string;
  description: string;
  category: Category;
  lessons: Lesson[];
  icon: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  notes?: string[];
  code: string;
  before?: string;
  tags?: string[];
}

export type Category =
  | 'foundations'
  | 'state-data'
  | 'typescript'
  | 'tailwind'
  | 'patterns';

export interface NavItem {
  moduleId: string;
  lessonId: string;
}
