import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CourseService } from '../../services/course/course-service';
import { AssessmentService } from '../../services/assessment/assessment-service';
import { NoteService } from '../../services/note/note-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-overview',
  imports: [
    CommonModule,
  ],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.css',
})
export class OverviewComponent implements OnInit {

    totalCourses = 0;
    totalAssessments = 0;
    totalNotes = 0;

    loading = false;
    errorMessage: string | null = null;

    constructor(
        private courseService: CourseService,
        private assessmentService: AssessmentService,
        private noteService: NoteService,
        private router: Router
    ) {}

    ngOnInit(): void {
        this.loadOverview();
    }

    loadOverview(): void {
        this.loading = true;

        this.courseService.getAllCourses().subscribe({
            next: res => this.totalCourses = Array.isArray(res) ? res.length : 0
        });

        this.assessmentService.getAllAssessments().subscribe({
            next: res => this.totalAssessments = Array.isArray(res) ? res.length : 0
        });

        this.noteService.getAllNotes().subscribe({
            next: res => {
                this.totalNotes = Array.isArray(res) ? res.length : 0;
                this.loading = false;
            },
            error: () => {
                this.errorMessage = 'Erreur lors du chargement du tableau de bord';
                this.loading = false;
            }
        });
    }

    goTo(path: string): void {
        this.router.navigate([path]);
    }
}
