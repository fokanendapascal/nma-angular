import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NoteService } from '../../../services/note/note-service';
import { Router } from '@angular/router';
import { NoteRequest, NoteResponse } from '../../../core/api/models';

@Component({
    selector: 'app-new-note',
    imports: [
        CommonModule,
        ReactiveFormsModule
    ],
    templateUrl: './new-note.component.html',
    styleUrl: './new-note.component.css',
})
export class NewNoteComponent implements OnInit {

    noteForm:  FormGroup;
    notes: NoteResponse[] = [];
    loading = false;
    errorMessage: string | null = null

    constructor(
        private fb: FormBuilder,
        private noteService: NoteService,
        private router: Router
    ) {
        this.noteForm = this.fb.nonNullable.group({
            score: [0, [Validators.required, Validators.min(0), Validators.max(20)]],
            validated: [false, Validators.required],
            studentId: [0, Validators.required],
            assessmentId: [0, Validators.required],
        });
    }

    ngOnInit(): void {}

    submit(): void {
        if (this.noteForm.invalid) {
            this.noteForm.markAllAsTouched();
            return;
        }

        const payload: NoteRequest = this.noteForm.getRawValue();

        this.loading = true;
        this.noteService.createNote(payload).subscribe({
            next: () => {
                alert('Note créée avec succès');
                this.router.navigate(['/notes']);
            },
            error: () => {
                this.errorMessage = 'Erreur lors de la création';
                this.loading = false;
            }
        });
    }

    cancel(): void {
        this.router.navigate(['/notes']);
    }

}
