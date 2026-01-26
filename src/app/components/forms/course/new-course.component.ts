import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CourseService } from '../../../services/course/course-service';
import { Router } from '@angular/router';
import { CourseRequest } from '../../../core/api/models';

@Component({
    selector: 'app-new-course',
    imports: [
        CommonModule,
        ReactiveFormsModule,
    ],
    templateUrl: './new-course.component.html',
    styleUrl: './new-course.component.css',
})
export class NewCourseComponent {

    courseForm!: FormGroup;
    loading = false;
    errorMessage: string | null = null;

    constructor(
        private fb: FormBuilder,
        private courseService: CourseService,
        private router: Router
    ) {}

    ngOnInit(): void {
        this.initForm();
    }

    private initForm(): void {
        this.courseForm = this.fb.group({
            code: ['', Validators.required],
            title: ['', Validators.required],
            credit: [1, [Validators.required, Validators.min(1)]],
            level: ['', Validators.required],
            teacherId: [null, Validators.required],
        });
    }

    submit(): void {
        if (this.courseForm.invalid) {
            this.courseForm.markAllAsTouched();
            return;
        }

        this.loading = true;
        this.errorMessage = null;

        const payload: CourseRequest = this.courseForm.value;

        this.courseService.createCourse(payload).subscribe({
            next: () => {
              this.loading = false;
              this.router.navigate(['/courses']);
            },
            error: (err) => {
              console.error(err);
              this.errorMessage = "Erreur lors de la création du cours";
              this.loading = false;
            }
        });
    }

    cancel(): void {
        this.router.navigate(['/courses']);
    }
}
