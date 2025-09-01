import { Component } from '@angular/core';
import { CommonService } from '../common.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-studentdetails',
  templateUrl: './studentdetails.component.html',
  styleUrls: ['./studentdetails.component.scss']
})
export class StudentdetailsComponent {

  public student:any
  constructor(private commonService:CommonService,private activatedRoute:ActivatedRoute){
    activatedRoute.params.subscribe(
      (data:any)=>{
        commonService.getperticularStudentDetails(data.id).subscribe(
          (response:any)=>{
                  this.student=response
                  console.log("single student",this.student)
          },()=>{
    
          }
        )

      }
    )

  }

  displayedColumns: string[] = ['no','qualification', 'year', 'percentage', ];

}
