import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class CommonService {

  public sid:any;
   public baseUrl:string="https://62b9299dff109cd1dc8ca34f.mockapi.io/students"

  constructor(private httpClient:HttpClient) { }

  loginService(data:any):Observable<any>{
     const headers = new HttpHeaders({
      // 'Content-Type': 'application/json',
      'x-api-key': 'reqres-free-v1'
      // 'Authorization': `Bearer ${yourToken}`, // Only if needed
    });
    return this.httpClient.post("https://reqres.in/api/login",data, { headers })
  }

  postStudentService(data:any):Observable<any>{
    return this.httpClient.post(this.baseUrl,data)
  }
  getStudentDetails():Observable<any>{
    return this.httpClient.get(this.baseUrl)
  }
  getperticularStudentDetails(id:number):Observable<any>{
    return this.httpClient.get(this.baseUrl+"/"+id)
  }
  updateStudentDetails(id:number,data:any):Observable<any>{
    return this.httpClient.put(this.baseUrl+"/"+id,data)
  }
  deleteStudent(id:number){
    return this.httpClient.delete(this.baseUrl+"/"+id)
  }



  studentIdForEditdetails(id:number){
    this.sid=id;
  }
}
