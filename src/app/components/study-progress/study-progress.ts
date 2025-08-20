import { Component } from '@angular/core';
import { StudyProgressInfo } from '../../models/StudyProgress';

import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-study-progress',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './study-progress.html',
  styleUrl: './study-progress.scss'
})
export class StudyProgress {
  studyForm: FormGroup;
  studyList: StudyProgressInfo[] = [];

  constructor(private fb: FormBuilder) {
    this.studyForm = this.fb.group({
      date:['', Validators.required],
      topic:['', Validators.required],
      hours:['', Validators.required],
      notes:['']
    });
  }

  addStudy() {
      if(this.studyForm.valid) {
        this.studyList.push(this.studyForm.value);
      }
    }

}
