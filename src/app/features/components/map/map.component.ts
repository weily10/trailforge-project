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
  GeoJSONSource,
  GeolocateControl,
  LngLat,
  LngLatBounds,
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
  /** Emits the map instance once the style has loaded and the route layer exists. */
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

        map.on('load', () => {
          this.initRouteLayer(map);
          this.zone.run(() => this.mapReady.emit(map));
        });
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

  /** Draws the route. Coordinates are [lng, lat]. Pass an empty array to clear it. */
  setRoute(coords: [number, number][], fitBounds = false): void {
    const map = this.map;
    const src = map?.getSource('route') as GeoJSONSource | undefined;
    console.log('setRoute', { hasMap: !!map, hasSource: !!src, coords });

    if (!map || !src) return; // map or layer not ready yet

    this.zone.runOutsideAngular(() => {
      src.setData({
        type: 'Feature',
        properties: {},
        geometry: { type: 'LineString', coordinates: coords },
      });

      if (fitBounds && coords.length > 1) {
        const bounds = coords.reduce(
          (b, c) => b.extend(c),
          new LngLatBounds(coords[0], coords[0]),
        );
        map.fitBounds(bounds, { padding: 60 });
      }
    });
  }

  private initRouteLayer(map: MapLibreMap): void {
    map.addSource('route', {
      type: 'geojson',
      data: { type: 'FeatureCollection', features: [] },
    });

    // Casing layer (outline) for contrast, then the main line
    map.addLayer({
      id: 'route-casing',
      type: 'line',
      source: 'route',
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: { 'line-color': '#ffffff', 'line-width': 8 },
    });
    map.addLayer({
      id: 'route-line',
      type: 'line',
      source: 'route',
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: { 'line-color': '#2e7d32', 'line-width': 5 },
    });
  }

  ngOnDestroy(): void {
    this.map?.remove();
  }
}
