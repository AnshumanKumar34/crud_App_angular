import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeComponent } from './home';
import { StudentFormComponent } from '../student-form/student-form';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CommonModule } from '@angular/common';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HomeComponent,            // Standalone component under test
        StudentFormComponent,     // Any child standalone components used in template
        HttpClientTestingModule,  // For HttpClient in services
        CommonModule              // Needed if template uses *ngIf, *ngFor, etc.
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
