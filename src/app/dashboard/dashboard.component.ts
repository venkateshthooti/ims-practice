import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  isSidenavOpen = true;

  constructor(private router:Router){

  }
  logout(){
    sessionStorage.removeItem("token")
    this.router.navigateByUrl("/login")
  }
}
