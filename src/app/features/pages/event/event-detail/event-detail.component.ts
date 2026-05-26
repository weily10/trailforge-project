import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/components/shared.module';
import { ActivatedRoute } from '@angular/router';
import { EventService } from '../services/event.service';
import { eventType } from 'src/app/models/eventType.model';
import { LeafletModule } from '@asymmetrik/ngx-leaflet'; // 1. Import it here
import * as L from 'leaflet';
@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SharedModule, LeafletModule],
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

  myLocation = L.latLng(25.033964, 121.564468); // Example: Taipei 101
  options: L.MapOptions = {
    layers: [
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
      }),
      L.marker(this.myLocation),
    ],
    zoom: 50,
    center: L.latLng(25.033964, 121.564468),
  };

  onSubmit() {
    console.log();

    // this.eventService.joinEvent;
  }
}
