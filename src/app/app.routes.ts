import { Routes} from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';
import { OverviewComponent } from './pages/overview/overview.component';
import { UsersComponent } from './pages/users/users.component';
import { TeachersComponent } from './pages/teachers/teachers.component';
import { StudentsComponent } from './pages/students/students.component';
import { CoursesComponent } from './pages/courses/courses.component';
import { AssessmentsComponent } from './pages/assessments/assessments.component';
import { NotesComponent } from './pages/notes/notes.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { ApplicationGuardService } from './services/guard/application-guard.service';
import { NewUserComponent } from './components/forms/user/new-user.component';
import { NewTeacherComponent } from './components/forms/teacher/new-teacher.component';
import { NewStudentComponent } from './components/forms/student/new-student.component';
import { NewCourseComponent } from './components/forms/course/new-course.component';
import { NewAssessmentComponent } from './components/forms/assessment/new-assessment.component';
import { NewNoteComponent } from './components/forms/note/new-note.component';
import { StatistiquesComponent } from './pages/statistiques/statistiques.component';

export const routes: Routes = [

    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },

    {
        path: '',
        component: LayoutComponent,
        canActivate: [ApplicationGuardService],
        children: [

            // Redirection par défaut vers 'dashboard' quand on accède à la racine
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

            { path: 'dashboard', component: OverviewComponent, title: 'Tableau de bord' },

            { path: 'users/add', component: NewUserComponent },
            { path: 'users/edit/:id', component: NewUserComponent },
            { path: 'users', component: UsersComponent, title: 'Utilisateurs' },

            { path: 'teachers/new/:userId', component: NewTeacherComponent },
            { path: 'teachers/edit/:id', component: NewTeacherComponent },
            { path: 'teachers', component: TeachersComponent, title: 'Enseignants' },

            { path: 'students/new/:userId', component: NewStudentComponent },
            { path: 'students/edit/:id', component: NewStudentComponent },
            { path: 'students', component: StudentsComponent, title: 'Étudiants' },

            { path: 'courses/new', component: NewCourseComponent },
            { path: 'courses/edit/:id', component: NewCourseComponent },
            { path: 'courses', component: CoursesComponent, title: 'Cours' },

            { path: 'assessments/new', component: NewAssessmentComponent },
            { path: 'assessments/edit/:id', component: NewAssessmentComponent  },
            { path: 'assessments', component: AssessmentsComponent, title: 'Évaluations' },

            { path: 'notes/new', component: NewNoteComponent },
            { path: 'notes/edit/:id', component: NewNoteComponent },
            { path: 'notes', component: NotesComponent, title: 'Notes' },

            { path: 'stats', component: StatistiquesComponent, title: 'Statistiques' }
        ]

    },

    { path: '**', redirectTo: '' }
];
