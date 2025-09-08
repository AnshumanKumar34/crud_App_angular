import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student';
import { Student } from '../../models/student';
import { StudentFormComponent } from '../student-form/student-form';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, StudentFormComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {
  students: Student[] = [];
  newStudent: Student = { name: '', age: 0, email: '', course: 'JAVA' };
  editingStudent: Student | null = null;
  showAddForm = false;

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.getStudents().subscribe(data => {
      this.students = data;
    });
  }

  addStudent(): void {
    this.showAddForm = true;
    this.editingStudent = null;
  }

  editStudent(student: Student): void {
    this.editingStudent = { ...student };
    this.showAddForm = true;
  }

  deleteStudent(id?: number): void {
    if (!id) return;
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(id).subscribe(() => {
        this.loadStudents();
      });
    }
  }

  handleSave(student: Student): void {
    if (student.id) {
      this.studentService.updateStudent(student.id, student).subscribe(() => {
        this.showAddForm = false;
        this.editingStudent = null;
        this.loadStudents();
      });
    } else {
      this.studentService.addStudent(student).subscribe(() => {
        this.showAddForm = false;
        this.loadStudents();
      });
    }
  }

  handleCancel(): void {
    this.showAddForm = false;
    this.editingStudent = null;
  }
}
