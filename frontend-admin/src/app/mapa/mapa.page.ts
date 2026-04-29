import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import * as Leaflet from 'leaflet';
import { icon, Marker } from 'leaflet';


@Component({
  selector: 'app-mapa',
  templateUrl: 'mapa.page.html',
  styleUrls: ['mapa.page.scss'],
})

export class MapaPage {
  map?: Leaflet.Map;
  lat: number = 38.38735; // Coordenada por defecto
  lon: number = -0.51238; // Coordenada por defecto

  constructor(private route: ActivatedRoute, private router: Router) {}

  ionViewDidEnter() {
    // Recoge los parámetros de la ruta
    this.route.queryParams.subscribe(params => {
      if(parseFloat(params['lat']) && parseFloat(params['lon'])){        
        this.lat = parseFloat(params['lat']) || this.lat; // Si no hay lat, usa la por defecto
        this.lon = parseFloat(params['lon']) || this.lon; // Si no hay lon, usa la por defecto
        this.leafletMap(); // Crea el mapa con las coordenadas
      } else{
        alert('El fichaje elegido no tiene coordenadas registradas');
        this.router.navigate(['/tabs/tab4']); // Redirige a la página anterior o una predeterminada
      }
    });
  }

  leafletMap() {
    const iconRetinaUrl = 'assets/marker-icon-2x.png';
    const iconUrl = 'assets/marker-icon.png';
    const shadowUrl = 'assets/marker-shadow.png';
    const iconDefault = icon({
      iconRetinaUrl,
      iconUrl,
      shadowUrl,
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      tooltipAnchor: [16, -28],
      shadowSize: [41, 41]
    });
    Marker.prototype.options.icon = iconDefault;

    // Destruye el mapa si ya existe para evitar superposiciones
    if (this.map) {
      this.map.remove();
    }

    // Crea el mapa centrado en las coordenadas del fichaje
    this.map = Leaflet.map('mapId').setView([this.lat, this.lon], 12);

    Leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: 'DISM © Ionic Leaflet',
    }).addTo(this.map);

    // Añade un marcador en las coordenadas
    Leaflet.marker([this.lat, this.lon]).addTo(this.map).bindPopup('Ubicación del Fichaje').openPopup();
  }
}

