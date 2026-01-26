import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiConfiguration } from '../../core/api/api-configuration';
import { AssessmentRequest, AssessmentResponse} from '../../core/api/models';
import { map, Observable } from 'rxjs';
import * as assessmentFunctions from '../../core/api/functions';

@Injectable({
  providedIn: 'root',
})
export class AssessmentService {

    constructor(
        private http: HttpClient,
        private config: ApiConfiguration
    ){}

    /**
     * Utilise la fonction générée createAssessment
     */
    createAssessment(assessment: AssessmentRequest): Observable<AssessmentResponse> {
        return assessmentFunctions.createAssessment(this.http, this.config.rootUrl, {body: assessment })
        .pipe(
            map(res => res.body as AssessmentResponse)
        );
    }

    /**
     * Utilise la fonction générée getAssessmentByTd
     */
    getAssessmentById(assessmentId: number): Observable<AssessmentResponse>{
        return assessmentFunctions.getAssessmentById(this.http, this.config.rootUrl, {id: assessmentId})
        .pipe(
            map(res => res.body as AssessmentResponse)
        );
    }

    /**
     * Utilise la fonction générée getAllAssessments
     */
    getAllAssessments(): Observable<AssessmentResponse[]> {
        return assessmentFunctions.getAllCourses(this.http, this.config.rootUrl)
        .pipe(
            map(res => res.body as AssessmentResponse[])
        );
    }

    /**
     * Utilise la fonction générée updateAssessment
     */
    updateAssessment(assessmentId: number, assessment: AssessmentRequest): Observable<AssessmentResponse> {
        return assessmentFunctions.updateAssessment(this.http, this.config.rootUrl, {id: assessmentId, body: assessment})
        .pipe(
            map(res => res.body as AssessmentResponse)
        );
    }

    /**
     * Utilise la fonction générée deleteAssessment
     */
    deleteAssessment(assessmentId: number): Observable<void> {
        return assessmentFunctions.deleteAssessment(this.http, this.config.rootUrl, {assessmentId: assessmentId})
        .pipe(
            map(res => res.body as void)
        );
    }
}
