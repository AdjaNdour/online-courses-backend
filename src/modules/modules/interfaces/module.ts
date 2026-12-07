export interface inputModule {
  title: string;
  description: string;
}

export interface updateModule {
  title: string;
  description: string;
}

export interface createModule {
  title: string;
  description: string;
  courseId: string;
}


export interface listeModuleQuery {
  page: number;
  per_page: number;
  search?: string;
  ordre?: string;
}
