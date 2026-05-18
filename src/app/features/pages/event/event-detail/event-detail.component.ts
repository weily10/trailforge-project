import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/components/shared.module';
import { ActivatedRoute } from '@angular/router';
import { EventService } from '../services/event.service';
import { eventType } from 'src/app/models/eventType.model';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SharedModule],
  selector: 'app-event-detail',
  templateUrl: './event-detail.component.html',
  styleUrls: ['./event-detail.component.css'],
})
export class EventDetailComponent {
  constructor(
    private route: ActivatedRoute,
    private eventService: EventService,
  ) {}
  eventData?: eventType;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.eventService.getEventById(id).subscribe((data) => {
        console.log('cara', data);

        this.eventData = data;
      });
    }
  }
  onSubmit() {}
}
