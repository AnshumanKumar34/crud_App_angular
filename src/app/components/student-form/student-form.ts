import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Student, Course } from '../../models/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './student-form.html',
  styleUrls: ['./student-form.css']
})
export class StudentFormComponent implements OnChanges {
  @Input() student: Student | null = null;
  @Output() save = new EventEmitter<Student>();
  @Output() cancelForm = new EventEmitter<void>();

  studentForm: FormGroup;

  courses: Course[] = ['JAVA', 'ANGULAR', 'SPRING_BOOT', 'REACT', 'PYTHON', 'C_SHARP'];

  constructor(private fb: FormBuilder) {
    this.studentForm = this.fb.group({
      name: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[A-Z][a-z]+(?: [A-Z][a-z]+)*$/) // Capitalized words only
        ]
      ],
      age: [null, [Validators.required, Validators.min(1)]],
      email: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[a-zA-Z0-9._%+-]+@gmail\.com$/) // Only valid Gmail format
        ]
      ],
      course: ['JAVA', Validators.required]
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['student']) {
      if (this.student) {
        this.studentForm.patchValue(this.student);
      } else {
        this.studentForm.reset({ name: '', age: null, email: '', course: 'JAVA' });
      }
    }
  }

  onSubmit() {
    if (this.studentForm.valid) {
      const studentData: Student = { ...this.studentForm.value };
      if (this.student?.id) {
        studentData.id = this.student.id;
      }
      this.save.emit(studentData);
      this.studentForm.reset({ name: '', age: null, email: '', course: 'JAVA' });
    }
  }

  cancel() {
    this.studentForm.reset({ name: '', age: null, email: '', course: 'JAVA' });
    this.cancelForm.emit();
  }
}
