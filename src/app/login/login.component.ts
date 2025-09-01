import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonService } from '../common.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

 public loginForm:FormGroup;

 constructor(private router:Router,private commonService:CommonService){
  this.loginForm=new FormGroup({
    email:new FormControl(),
    password:new FormControl()
   })
 }

 login(){
  this.commonService.loginService(this.loginForm.value).subscribe(
    (data:any)=>{
      console.log(data)
      sessionStorage.setItem("token",data.token)
      this.router.navigateByUrl("/dashboard")
    },(error:any)=>{
      console.log("login failed...")
    }   
  )
 }
}


