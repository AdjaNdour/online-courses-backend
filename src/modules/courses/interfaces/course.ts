import { CourseEtat } from "../courseEtat.js";
import { CourseCategory } from "../courseCategory.js";

export interface inputCourse {
  title: string;
  description: string;
  photo?: string | null;
  category?: CourseCategory;
  status?: CourseEtat;
}

export interface queryListeCourse {
  page: number;
  per_page: number;
  search?: string;
  ordre?: string;
}
