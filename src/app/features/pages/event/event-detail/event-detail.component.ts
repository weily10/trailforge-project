import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/components/shared.module';
import { ActivatedRoute } from '@angular/router';
import { EventService } from '../services/event.service';
import { eventType } from 'src/app/models/eventType.model';
import { Router } from '@angular/router';
import { Map as MapLibreMap, Marker } from 'maplibre-gl';
import { MapComponent } from '../../../components/map/map.component';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SharedModule, MapComponent],
  selector: 'app-event-detail',
  templateUrl: './event-detail.component.html',
  styleUrls: ['./event-detail.component.css'],
})
export class EventDetailComponent {
  eventId!: string;
  userId: string = '1223';
  attendees: any[] = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private eventService: EventService,
  ) {}
  eventData?: eventType;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.eventId = id || '';

    if (id) {
      this.eventService.getEventById(id).subscribe((data) => {
        console.log('cara', data);

        this.eventData = data;
      });
    }

    this.loadAttendees();
  }

  loadAttendees(): void {
    // this.isLoading = true;

    this.eventService
      .getAttendees(this.eventId)
      .pipe()
      .subscribe({
        next: (attendees) => {
          console.log('attendees', attendees);
          this.attendees = attendees;
          // this.attendeesList = attendees;
          // this.isLoading = false;
        },
      });
  }

  onSubmit() {
    if (!this.eventId) {
      alert('no event found');
      return;
    }
    this.eventService.joinEvent(this.userId, this.eventId).subscribe({
      next: (res) => {
        console.log('res1', res);
        this.loadAttendees();
        alert('joined successfully');
      },
      error: (err) => {
        alert(err.error);
      },
    });

    // this.eventService.joinEvent;
  }

  onCancel() {
    console.log(
      'dsada',
      this.eventData?.hostUserName?.id!,
      this.eventData?.id!,
    );

    this.eventService
      .cancelEvent(this.eventData?.id!, this.eventData?.hostUserName?.id!)
      .subscribe({
        next: (res) => {
          this.loadAttendees();
          this.router.navigate(['/']);
        },
        error: (err) => {
          console.log(err.error);
        },
      });
  }

  onMapReady(map: MapLibreMap): void {
    if (!this.eventData) return;
    new Marker().setLngLat([12341, 2331]).addTo(map);
  }
}
