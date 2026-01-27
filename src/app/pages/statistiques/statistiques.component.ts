import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType, Chart, registerables } from 'chart.js';

import { NoteResponse } from '../../core/api/models';
import { NoteService } from '../../services/note/note-service';

// CRUCIAL : Enregistrer les composants de Chart.js pour éviter l'erreur "pie is not a registered controller"
Chart.register(...registerables);

@Component({
    selector: 'app-statistiques',
    imports: [
        CommonModule,
        BaseChartDirective
    ],
    templateUrl: './statistiques.component.html',
    styleUrl: './statistiques.component.css',
})
export class StatistiquesComponent implements OnInit, OnDestroy {

    private destroy$ = new Subject<void>();

    notes: NoteResponse[] = [];
    totalNotes = 0;
    moyenneGenerale = 0;
    tauxValidation = 0;
    notesValidees = 0;
    notesNonValidees = 0;

    loading = false;
    errorMessage: string | null = null;

    // --- Configuration du Graphique ---
    public pieChartOptions: ChartConfiguration['options'] = {
        responsive: true,
        plugins: {
            legend: { display: true, position: 'top' },
        }
    };

    public pieChartData: ChartData<'pie', number[], string> = {
        labels: ['Validées', 'Non Validées'],
        datasets: [{ data: [0, 0], backgroundColor: ['#4caf50', '#f44336'] }]
    };

    public pieChartType: ChartType = 'pie';

    constructor(private noteService: NoteService) {}

    ngOnInit(): void {
        this.loadStats();
    }

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }

    loadStats(): void {
        this.loading = true;
        this.errorMessage = null;

        this.noteService.getAllNotes()
            .pipe(takeUntil(this.destroy$))
            .subscribe({
                next: (res) => {
                    this.notes = Array.isArray(res) ? res : [];
                    this.computeStats();
                    this.loading = false;
                },
                error: (err) => {
                    console.error('Erreur stats:', err);
                    this.errorMessage = 'Erreur lors du chargement des statistiques';
                    this.loading = false;
                }
            });
    }

    private computeStats(): void {
        this.totalNotes = this.notes.length;

        if (this.totalNotes === 0) {
            this.resetStats();
            return;
        }

        // 1. Calculer les valeurs d'abord
        const somme = this.notes.reduce((acc, n) => acc + (n.score ?? 0), 0);
        this.moyenneGenerale = Number((somme / this.totalNotes).toFixed(2));

        this.notesValidees = this.notes.filter(n => n.validated).length;
        this.notesNonValidees = this.totalNotes - this.notesValidees;
        this.tauxValidation = Number(((this.notesValidees / this.totalNotes) * 100).toFixed(1));

        // 2. Mettre à jour le graphique avec les valeurs fraîchement calculées
        this.updateChart();
    }

    private updateChart(): void {
        this.pieChartData = {
            ...this.pieChartData,
            datasets: [{
                ...this.pieChartData.datasets[0],
                data: [this.notesValidees, this.notesNonValidees]
            }]
        };
    }

    private resetStats(): void {
        this.moyenneGenerale = 0;
        this.tauxValidation = 0;
        this.notesValidees = 0;
        this.notesNonValidees = 0;
        this.updateChart();
    }
}
