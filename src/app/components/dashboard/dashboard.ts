import { Component } from '@angular/core';
import { Navbar } from "../navbar/navbar";
import { StudyProgress } from "../study-progress/study-progress";

@Component({
  selector: 'app-dashboard',
  imports: [Navbar, StudyProgress],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {

}
