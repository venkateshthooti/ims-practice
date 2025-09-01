import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { CommonService } from '../common.service';
import { ActivatedRoute, Route, Router } from '@angular/router';

@Component({
  selector: 'app-createstudent',
  templateUrl: './createstudent.component.html',
  styleUrls: ['./createstudent.component.scss']
})
export class CreatestudentComponent {
public studentid:any;
public sid:any;
public studentForm:FormGroup;

constructor(private commonService:CommonService,private activatedRoute:ActivatedRoute,private router:Router){
  this.studentForm=new FormGroup({
    
      name: new FormControl("",[Validators.required,]),
      gender: new FormControl("",[Validators.required,]),
      mobile: new FormControl("",[Validators.required,Validators.min(1000000000),Validators.max(9999999999)]),
      email: new FormControl("",[Validators.required,]),
      batch: new FormControl("",[Validators.required,]),
      address:new FormGroup({
        city: new FormControl(),
        mandal: new FormControl(),
        district: new FormControl("",[Validators.required]),
        state: new FormControl(),
        pincode: new FormControl("",[Validators.required,Validators.min(100000),Validators.max(999999)])
        }) ,
      education:new FormArray ([]) , 
      // {qualification:'SSC',year: 2012, percentage: 80},
      // {qualification:'Inter',year: 2014, percentage: 82},
      // {qualification:'B.TECH',year: 2018, percentage: 84},
      
      company: new FormGroup({
        name: new FormControl(),
        location: new FormControl(),
        package: new FormControl(),
        offerDate: new FormControl()
        }),
      sourceType:new  FormControl(),
      // sourceFrom: new FormControl(),
      // referralName: new FormControl()
    
  })

  this.studentForm.get('sourceType')?.valueChanges.subscribe(
    (sourceTypeValue)=>{
      if(sourceTypeValue=='Refer'){
        this.studentForm.addControl('referralName',new FormControl())
        this.studentForm.removeControl('sourceFrom')
      }else{      
        this.studentForm.addControl('sourceFrom',new FormControl())
        this.studentForm.removeControl('referralName')
      }
    }
  )

  activatedRoute.params.subscribe(
    (param:any)=>{
      this.sid=param.id
      this.commonService.getperticularStudentDetails(param.id).subscribe(

        (response:any)=>{
          for(let education of response.education){
            this.addEducation()
          }
            this.studentForm.patchValue(response)
        }
      )
    }
  )
  this.studentid=commonService.sid
  this.commonService.getperticularStudentDetails(this.studentid).subscribe(

    (response:any)=>{
      for(let education of response.education){
        this.addEducation()
      }
        this.studentForm.patchValue(response)
    }
  )
  
 

}

get educationArray(){
  return this.studentForm.get('education') as FormArray
}
addEducation(){
  this.educationArray.push(
    new FormGroup({
      qualification: new FormControl(),
      year: new FormControl(),
      percentage: new FormControl('', [
        Validators.required,
        Validators.min(0),
        Validators.max(100),
      ]),
    })
  );
}
delete(index:number){
  this.educationArray.removeAt(index);

}

submit(){
  if (this.studentForm.invalid) {
    console.log(this.studentForm)
    this.studentForm.markAllAsTouched();
    alert("Please enter mandatory fields...")

  }else{
   if(this.sid || this.studentid){


    this.commonService.updateStudentDetails(this.sid || this.studentid,this.studentForm.value).subscribe(
      (responsse)=>{
          alert("Updation successfull..")
          this.router.navigateByUrl("dashboard/allstudents")
          if(this.studentid){
            window.location.reload();
          }
          
      },(error)=>{
          alert("updation failed...")
      }
    )

   }else{
    console.log(this.studentForm.value)
    this.commonService.postStudentService(this.studentForm.value).subscribe(
      (postResponse:any)=>{
        alert('Student  Created  succesfully');
        this.router.navigateByUrl("dashboard/allstudents")
  
      },(error:any)=>{
        alert("Student Creation  failed...")
      }
    )
  
    }
   }
   this.commonService.sid=0
  
}


}
 
