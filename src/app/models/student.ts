export interface Student {
  id?: number;
  name: string;
  age: number;
  email: string;
  course: Course;
}

export type Course = 'JAVA' | 'ANGULAR' | 'SPRING_BOOT' | 'REACT' | 'PYTHON' | 'C_SHARP';
