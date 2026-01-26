import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiConfiguration } from '../../core/api/api-configuration';
import * as noteFunctions from '../../core/api/functions';
import { NoteRequest, NoteResponse } from '../../core/api/models';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NoteService {

    constructor(
        private http: HttpClient,
        private config: ApiConfiguration
    ){}

    /**
     * Utilise la fonction générée createNote
     */
    createNote(note: NoteRequest): Observable<NoteResponse> {
        return noteFunctions.createNote(this.http, this.config.rootUrl, {body: note })
        .pipe(
            map(res => res.body as NoteResponse)
        );
    }

    /**
     * Utilise la fonction générée getNoteByTd
     */
    getNoteById(noteId: number): Observable<NoteResponse>{
        return noteFunctions.getNoteById(this.http, this.config.rootUrl, {id: noteId})
        .pipe(
            map(res => res.body as NoteResponse)
        );
    }

    /**
     * Utilise la fonction générée getAllNotes
     */
    getAllNotes(): Observable<NoteResponse[]> {
        return noteFunctions.getAllNotes(this.http, this.config.rootUrl)
        .pipe(
            map(res => res.body as NoteResponse[])
        );
    }

    /**
     * Utilise la fonction générée updateNote
     */
    updateNote(noteId: number, note: NoteRequest): Observable<NoteResponse> {
        return noteFunctions.updateNote(this.http, this.config.rootUrl, {id: noteId, body: note})
        .pipe(
            map(res => res.body as NoteResponse)
        );
    }

    /**
     * Utilise la fonction générée deleteNote
     */
    deleteNote(noteId: number): Observable<void> {
        return noteFunctions.deleteNote(this.http, this.config.rootUrl, {noteId: noteId})
        .pipe(
            map(res => res.body as void)
        );
    }
}
