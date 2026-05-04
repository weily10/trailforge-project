import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FileUpload } from 'primeng/fileupload';

import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { SharedModule } from 'src/app/shared/components/shared.module';
import { MessageService } from 'primeng/api';
import { EventService } from './services/event.service';
import { eventType } from 'src/app/models/eventType.model';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SharedModule],
  selector: 'app-event',
  templateUrl: './event.component.html',
  styleUrls: ['./event.component.css'],
})
export class EventComponent {
  events: eventType[] = [];
  eventForm: FormGroup;
  imgUrl: string = '';
  visible: boolean = false;
  constructor(
    private fb: FormBuilder,
    private messageService: MessageService,
    private eventService: EventService,
    private router: Router,
  ) {
    this.eventForm = this.fb.group({
      fileSource: [null],
      eventTitle: ['', Validators.required],
      attenders: ['', Validators.required],
      date: ['', Validators.required],
      location: ['', Validators.required],
      summary: ['', Validators.required],
      imgUrl: [null],
    });
  }

  ngOnInit() {
    this.imgUrl = '';
  }

  onSubmit() {
    if (this.eventForm.valid) {
      const formData = new FormData();

      Object.keys(this.eventForm.controls).forEach((key) => {
        const value = this.eventForm.get(key)?.value;
        if (value !== null && value !== undefined && key !== 'imgUrl') {
          // We skip 'imgUrl' here because we handle the file separately below
          if (key === 'date') {
            // FIX: Convert Date to ISO string so Spring can parse it
            formData.append(key, new Date(value).toISOString());
          } else {
            formData.append(key, value);
          }
        }
      });

      const file = this.eventForm.get('imgUrl')?.value;
      if (file) {
        formData.append('file', file);
      }

      this.eventService.saveEvent(formData).subscribe({
        next: (res) => {
          this.events.push(res);
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Event Created',
          });
          this.router.navigate(['/']);
          this.eventForm.reset();
          this.imgUrl = '';
        },
        error(err) {
          console.log(err);
        },
      });
    } else {
      this.messageService.add({
        severity: 'warn',
        summary: 'Warn',
        detail: 'form invalid',
      });
    }
  }

  onUpload(event: any) {
    this.messageService.add({
      severity: 'info',
      summary: 'Success',
      detail: 'File Uploaded with Basic Mode',
    });
  }

  onFileSelect(event: any) {
    if (event.files && event.files.length > 0) {
      const file = event.files[0];
      this.eventForm.patchValue({ imgUrl: file });
      this.eventForm.get('imgUrl')?.updateValueAndValidity();
    }
  }

  openUploadDialog() {
    this.visible = true;
  }

  saveImage(fileUpload: FileUpload) {
    if (fileUpload.files && fileUpload.files.length > 0) {
      const file = fileUpload.files[0];
      this.imgUrl = URL.createObjectURL(file);
    }

    this.visible = false;

    // Optional: Clear the file selection so the dialog is fresh next time
    fileUpload.clear();
  }

  removePic() {
    this.imgUrl = '';
    this.eventForm.patchValue({ imgUrl: null });
  }
}
