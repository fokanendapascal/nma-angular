import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NoteResponse } from '../../core/api/models';
import { NoteService } from '../../services/note/note-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-notes',
  imports: [
    CommonModule,
  ],
  templateUrl: './notes.component.html',
  styleUrl: './notes.component.css',
})
export class NotesComponent {

    notes: NoteResponse[] = [];
    loading = false;
    errorMessage: string | null = null;

    constructor(
        private noteService: NoteService,
        private router: Router
    ) {}

    ngOnInit(): void {
        this.fetchNotes();
    }

    fetchNotes(): void {
        this.loading = true;
        this.errorMessage = null;

        this.noteService.getAllNotes().subscribe({
            next: async (response: any) => {
                let data = response;

                // Si c'est un Blob, on doit le convertir en texte puis en JSON
                if (response instanceof Blob) {
                    const text = await response.text();
                    data = JSON.parse(text);
                }

                // Une fois converti, on applique la logique de vérification
                if (Array.isArray(data)) {
                    this.notes = data;
                } else if (data && Array.isArray(data.body)) {
                    this.notes = data.body;
                } else {
                    this.notes = [];
                }
                this.loading = false;
            },
            error: (err) => {
                this.errorMessage = "Erreur lors du chargement des notes.";
                this.loading = false;
            }
        });
    }

    addNewNote(): void {
        this.router.navigate(['/notes/new']);
    }

    editNote(id: number): void {
        this.router.navigate([`/notes/edit/${id}`]);
    }

    removeNote(id: number): void {
        if (confirm("Êtes-vous sûr de vouloir supprimer cette note ?" )) {
            this.noteService.deleteNote(id).subscribe({
                next: () => {
                    this.fetchNotes();
                } ,
                error: (err) => {
                    console.error(`Erreur suppression:`, err);
                    alert("Erreur lors de la suppression de note");
                }
            });
        }
    }

}
