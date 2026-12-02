import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  afterNextRender,
  inject,
  ViewChild,
  Input,
  Output,
  EventEmitter,
} from '@angular/core';
import {
  GeolocateControl,
  LngLat,
  Map as MapLibreMap,
  NavigationControl,
  ScaleControl,
} from 'maplibre-gl';

@Component({
  selector: 'app-map',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div #container class="map-container"></div>`,
  styleUrls: ['./map.component.css'],
})
export class MapComponent implements OnDestroy {
  private readonly zone = inject(NgZone);
  @ViewChild('container', { static: true })
  container!: ElementRef<HTMLDivElement>;
  /** [lng, lat]. Read once at init; use the exposed map instance to move it later. */
  @Input() center: [number, number] = [121.4637, 25.0143];
  @Input() zoom = 11;
  /** Any MapLibre style URL. OpenFreeMap needs no API key. */
  @Input() styleUrl = 'https://tiles.openfreemap.org/styles/liberty';
  /** Emits the map instance once the style has loaded. */
  @Output() mapReady = new EventEmitter<MapLibreMap>();

  /** Emits clicks, re-entered into the Angular zone. */
  @Output() mapClick = new EventEmitter<LngLat>();

  private map?: MapLibreMap;

  constructor() {
    afterNextRender(() => {
      this.zone.runOutsideAngular(() => {
        const map = new MapLibreMap({
          container: this.container.nativeElement,
          style: this.styleUrl,
          center: this.center,
          zoom: this.zoom,
        });

        map.addControl(
          new NavigationControl({ visualizePitch: true }),
          'top-right',
        );
        map.addControl(new ScaleControl({ unit: 'metric' }), 'bottom-left');
        map.addControl(
          new GeolocateControl({
            positionOptions: { enableHighAccuracy: true },
            trackUserLocation: true,
          }),
          'top-right',
        );

        map.on('load', () => this.zone.run(() => this.mapReady.emit(map)));
        map.on('click', (e: any) =>
          this.zone.run(() => this.mapClick.emit(e.lngLat)),
        );

        map.on('error', (e) => console.error('MapLibre error:', e.error));
        map.on('zoomend', () => {
          console.log(
            'zoom:',
            map.getZoom().toFixed(2),
            'styleLoaded:',
            map.isStyleLoaded(),
            'canvas:',
            map.getCanvas().width,
            'x',
            map.getCanvas().height,
          );
        });

        this.map = map;
      });
    });
  }

  ngOnDestroy(): void {
    this.map?.remove();
  }
}
