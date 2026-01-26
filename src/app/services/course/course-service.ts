import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiConfiguration } from '../../core/api/api-configuration';
import { CourseRequest, CourseResponse } from '../../core/api/models';
import { map, Observable } from 'rxjs';
import * as courseFunctions from '../../core/api/functions';

@Injectable({
    providedIn: 'root',
})
export class CourseService {

    constructor(
        private http: HttpClient,
        private config: ApiConfiguration
    ){}

    /**
     * Utilise la fonction générée createCourse
     */
    createCourse(course: CourseRequest): Observable< CourseResponse> {
        return courseFunctions.createCourse(this.http, this.config.rootUrl, {body: course })
        .pipe(
            map(res => res.body as CourseResponse)
        );
    }

    /**
     * Utilise la fonction générée getCourseByTd
     */
    getCourseById(courseId: number): Observable<CourseResponse>{
        return courseFunctions.getCourseById(this.http, this.config.rootUrl, {id: courseId})
        .pipe(
            map(res => res.body as CourseResponse)
        );
    }

    /**
     * Utilise la fonction générée getAllCourses
     */
    getAllCourses(): Observable<CourseResponse[]> {
        return courseFunctions.getAllCourses(this.http, this.config.rootUrl)
        .pipe(
            map(res => res.body as CourseResponse[])
        );
    }

    /**
     * Utilise la fonction générée updateCourse
     */
    updateCourse(courseId: number, course: CourseRequest): Observable<CourseResponse> {
        return courseFunctions.updateCourse(this.http, this.config.rootUrl, {id: courseId, body: course})
        .pipe(
            map(res => res.body as CourseResponse)
        );
    }

    /**
     * Utilise la fonction générée deleteCourse
     */
    deleteCourse(courseId: number): Observable<void> {
        return courseFunctions.deleteCourse(this.http, this.config.rootUrl, {courseId: courseId})
        .pipe(
            map(res => res.body as void)
        );
    }

}
