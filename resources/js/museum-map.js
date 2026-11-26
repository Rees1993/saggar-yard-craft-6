import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import '../css/museum-map.css';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const icon = L.icon({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIconRetina,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
});

export function mountMap(element) {
    const location = [Number(element.dataset.latitude), Number(element.dataset.longitude)];
    if (!location.every(Number.isFinite)) {
        return;
    }

    const canvas = document.createElement('div');
    canvas.className = 'size-full';
    canvas.setAttribute('role', 'group');
    canvas.setAttribute('aria-label', 'Interactive map');
    element.append(canvas);
    const map = L.map(canvas, { scrollWheelZoom: false }).setView(location, 15);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);
    const label = document.createElement('span');
    label.textContent = element.dataset.label;
    L.marker(location, { icon, alt: element.dataset.label }).addTo(map).bindPopup(label);
    return () => {
        map.remove();
        canvas.remove();
    };
}
