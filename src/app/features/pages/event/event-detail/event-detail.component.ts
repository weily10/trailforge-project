import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/components/shared.module';
import { ActivatedRoute } from '@angular/router';
import { EventService } from '../services/event.service';
import { eventType } from 'src/app/models/eventType.model';
import { Router } from '@angular/router';
import { LngLat, Map as MapLibreMap, Marker } from 'maplibre-gl';
import { MapComponent } from '../../../components/map/map.component';
import { UserService } from 'src/app/core/services/user.service';
import { Attendee } from 'src/app/core/models/attendee.model';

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
  attendees: Attendee[] = [];
  showConfirm: boolean = false;
  userData = this.userService.userData;
  isSameHost: boolean = false;
  showAttendees: boolean = false;

  @ViewChild('mapCmp') mapCmp!: MapComponent;
  private waypoints: [number, number][] = [];

  onMapClick(lngLat: LngLat): void {
    this.waypoints.push([lngLat.lng, lngLat.lat]);
    // ...fetch the route from your routing service, then:
    // this.mapCmp.setRoute(routeCoords, true);
  }

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private eventService: EventService,
    private userService: UserService,
  ) {}
  eventData?: eventType;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.eventId = id || '';

    if (id) {
      this.eventService.getEventById(id).subscribe((data) => {
        console.log('cara', data);

        this.eventData = data;
        this.isSameHost =
          this.eventData?.hostUserName?.id == this.userData()?.id
            ? true
            : false;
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
    this.showConfirm = true;
  }

  confirmCancel() {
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
    new Marker().setLngLat([90, 90]).addTo(map);
    this.mapCmp.setRoute(
      [
        [121.46, 25.01],
        [121.5, 25.03],
        [121.53, 25.05],
      ],
      true,
    );
  }
}
