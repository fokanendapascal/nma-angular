import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CourseResponse } from '../../core/api/models';
import { CourseService } from '../../services/course/course-service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-courses',
    imports: [
        CommonModule,
    ],
    templateUrl: './courses.component.html',
    styleUrl: './courses.component.css',
})
export class CoursesComponent implements OnInit {

    courses: CourseResponse[] = [];
    loading = false;
    errorMessage: string | null = null;

    constructor(
        private courseService: CourseService,
        private router : Router
    ) {}

    ngOnInit(): void {
        this.fetchCourses();
    }

    fetchCourses(): void {
        this.loading = true;
        this.errorMessage = null;

        this.courseService.getAllCourses().subscribe({
            next: async (response: any) => {
                let data = response;

                // Si c'est un Blob, on doit le convertir en texte puis en JSON
                if (response instanceof Blob) {
                    const text = await response.text();
                    data = JSON.parse(text);
                }

                // Une fois converti, on applique la logique de vérification
                if (Array.isArray(data)) {
                    this.courses = data;
                } else if (data && Array.isArray(data.body)) {
                    this.courses = data.body;
                } else {
                    this.courses = [];
                }
                this.loading = false;
            },
            error: (err) => {
                this.errorMessage = "Erreur lors du chargement.";
                this.loading = false;
            }
        });
    }

    addNewCourse(): void {
        this.router.navigate(['/courses/new']);
    }

    editCourse(id: number): void {
        this.router.navigate([`/courses/edit/${id}`]);
    }

    removeCourse(id: number): void {
        if (confirm("Êtes-vous sûr de vouloir supprimer ce cours ?")) {
            // On ne met pas loading = true pour ne pas faire disparaître le tableau
            this.courseService.deleteCourse(id).subscribe({
                next: () => {
                    this.fetchCourses();
                },
                error: (err) => {
                    console.error(`Erreur suppression:`, err);
                    alert("Erreur lors de la suppression du cours");
                }
            });
        }
    }

    goBack(): void {
        this.router.navigate(['/courses']);
    }

}
