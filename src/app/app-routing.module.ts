import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AuthenticationGuard } from './authentication.guard';
import { CreatestudentComponent } from './createstudent/createstudent.component';
import { AllstudentsComponent } from './allstudents/allstudents.component';
import { StudentdetailsComponent } from './studentdetails/studentdetails.component';
import { DeactivateGuard } from './deactivate.guard';


const routes: Routes = [
  {path:"",component:LoginComponent},
  {path:"login",component:LoginComponent},
  {path:"dashboard",canActivate:[AuthenticationGuard], component:DashboardComponent ,children:[
    {path:"createStudent",canDeactivate:[DeactivateGuard],component:CreatestudentComponent},
    {path:"allstudents",component:AllstudentsComponent},
    {path:"student-details/:id",component:StudentdetailsComponent},
    {path:"edit-student-details/:id",canDeactivate:[DeactivateGuard],component:CreatestudentComponent}
  ]}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
