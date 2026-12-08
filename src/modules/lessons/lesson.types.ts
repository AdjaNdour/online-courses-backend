export interface CreateLesson {
  title: string;
  content?: string | null;
  moduleId: string;
}

export interface UpdateLesson {
  title: string;
  content: string | null;
}
