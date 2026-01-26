import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CourseResponse } from '../../../core/api/models';
import { AssessmentService } from '../../../services/assessment/assessment-service';
import { CourseService } from '../../../services/course/course-service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-new-assessment',
    imports: [
        CommonModule,
        ReactiveFormsModule,

    ],
    templateUrl: './new-assessment.component.html',
    styleUrl: './new-assessment.component.css',
})
export class NewAssessmentComponent implements OnInit {

    // Utilisation de non-null assertion ou initialisation directe
    assessmentForm: FormGroup;
    courses: CourseResponse[] = [];
    loading = false;
    errorMessage: string | null = null;

    constructor(
        private fb: FormBuilder,
        private assessmentService: AssessmentService,
        private courseService: CourseService,
        private router: Router
    ) {
        // Initialisation directe dans le constructeur est plus propre
        this.assessmentForm = this.fb.group({
            type: ['', Validators.required],
            weight: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
            date: ['', Validators.required],
            courseId: [null, Validators.required], // null est préférable pour le validateur 'required'
        });
    }

    ngOnInit(): void {
        this.fetchCourses();
    }

    fetchCourses(): void {
        this.courseService.getAllCourses().subscribe({
            next: (res: any) => {
                // Gestion de la structure de réponse
                this.courses = Array.isArray(res) ? res : (res.body || []);
            },
            error: (err) => {
                console.error('Fetch error:', err);
                this.errorMessage = 'Erreur lors du chargement des cours';
            }
        });
    }

    submit(): void {
        if (this.assessmentForm.invalid) {
            this.assessmentForm.markAllAsTouched();
            return;
        }

        this.loading = true;
        this.errorMessage = null;

        // Utilisation de getRawValue() pour récupérer toutes les valeurs
        const formValue = this.assessmentForm.getRawValue();

        const request = {
            ...formValue,
            weight: Number(formValue.weight),
            courseId: Number(formValue.courseId),
        };

        this.assessmentService.createAssessment(request).subscribe({
            next: () => {
                // Utilisation d'un feedback plus moderne que alert si possible
                this.router.navigate(['/assessments']);
            },
            error: (err) => {
                console.error('Submit error:', err);
                this.errorMessage = 'Erreur lors de la création de l’évaluation';
                this.loading = false;
            }
        });
    }

    cancel(): void {
        this.router.navigate(['/assessments']);
    }
}
