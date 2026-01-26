import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AssessmentResponse } from '../../core/api/models';
import { AssessmentService } from '../../services/assessment/assessment-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-assessments',
  imports: [
    CommonModule,
  ],
  templateUrl: './assessments.component.html',
  styleUrl: './assessments.component.css',
})
export class AssessmentsComponent {

    assessments: AssessmentResponse[] = [];
    loading = false;
    errorMessage: string | null = null;

    constructor(
      private assessmentService: AssessmentService,
      private router : Router
    ) {}

    ngOnInit(): void {
        this.fetchAssessments();
    }

    fetchAssessments(): void {
        this.loading = true;
        this.errorMessage = null;

        this.assessmentService.getAllAssessments().subscribe({
            next: async (response: any) => {
                let data = response;

                // Si c'est un Blob, on doit le convertir en texte puis en JSON
                if (response instanceof Blob) {
                    const text = await response.text();
                    data = JSON.parse(text);
                }

                // Une fois converti, on applique la logique de vérification
                if (Array.isArray(data)) {
                    this.assessments = data;
                } else if (data && Array.isArray(data.body)) {
                    this.assessments = data.body;
                } else {
                    this.assessments = [];
                }
                this.loading = false;
            },
            error: (err) => {
                this.errorMessage = "Erreur lors du chargement.";
                this.loading = false;
            }
        });
    }

    addNewAssessment(): void {
        this.router.navigate(['/assessments/new']);
    }

    editAssessment(id: number): void {
        this.router.navigate([`/assessments/edit/${id}`]);
    }

    removeAssessment(id: number): void {
        if (confirm("Êtes-vous sûr de vouloir supprimer cet évaluation ?")) {
        // On ne met pas loading = true pour ne pas faire disparaître le tableau
        this.assessmentService.deleteAssessment(id).subscribe({
            next: () => {
            this.fetchAssessments();
            },
            error: (err) => {
            console.error(`Erreur suppression:`, err);
            alert("Erreur lors de la suppression de l'évaluation");
            }
        });
        }
    }

    goBack(): void {
        this.router.navigate(['/assessments']);
    }

}
