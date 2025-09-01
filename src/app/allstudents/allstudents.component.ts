import { Component, AfterViewInit, ViewChild } from '@angular/core';
import { CommonService } from '../common.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { CreatestudentComponent } from '../createstudent/createstudent.component';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-allstudents',
  templateUrl: './allstudents.component.html',
  styleUrls: ['./allstudents.component.scss'],
})
export class AllstudentsComponent implements AfterViewInit {

  public studentid:any;
  public studnetForm: any = []; // Holds the student data

  displayedColumns: string[] = ['id','name', 'gender','batch', 'address', 'education','company','actions'];
  dataSource = new MatTableDataSource<any>([]); // Initialize with an empty array

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private commonService: CommonService,public dialog: MatDialog ,private activatedRoute:ActivatedRoute) {
    // Fetch the student details from the service
    this.commonService.getStudentDetails().subscribe(
      (response: any) => {
        this.studnetForm = response;
        this.dataSource.data = this.studnetForm; // Update the MatTableDataSource with the new data
        console.log('Response:', this.studnetForm);
      },
      (error) => {
        console.error('Error fetching student data:', error);
      }
    );
    
  }
  reload(){
    this.commonService.getStudentDetails().subscribe(
      (response: any) => {
        this.studnetForm = response;
        this.dataSource.data = this.studnetForm; // Update the MatTableDataSource with the new data
        console.log('Response:', this.studnetForm);
      },
      (error) => {
        console.error('Error fetching student data:', error);
      }
    );
  }
  openDialog(id:number) {
    this.commonService.studentIdForEditdetails(id)
   
    const dialogRef = this.dialog.open(CreatestudentComponent);

    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);
    });
  }
  delete(id:number){
    this.commonService.deleteStudent(id).subscribe(
      (data)=>{
        alert("Deletion successful...")
        // window.location.reload()
        this.reload()

      },(error)=>{
        alert("deletion failed...")
      }
    )

  }



  ngAfterViewInit() {
    // Attach the paginator after the view is initialized
    this.dataSource.paginator = this.paginator;
  }


}
