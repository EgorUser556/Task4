import { useEffect } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import pinSvg from '../../assets/icons/pin.svg';
import styles from './styled.module.css';

const DEFAULT_CENTER = [51.9, 7.6];
const DEFAULT_ZOOM = 7;

const pinIcon = L.icon({
  iconUrl: pinSvg,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -30],
});

function FitBounds({ items }) {
  const map = useMap();

  useEffect(() => {
    if (items.length === 0) return;
    const bounds = L.latLngBounds(items.map(({ lat, lng }) => [lat, lng]));
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 10 });
  }, [map, items]);

  return null;
}

export default function LocationsMap({ items }) {
  return (
    <MapContainer
      className={styles.map}
      center={DEFAULT_CENTER}
      zoom={DEFAULT_ZOOM}
      scrollWheelZoom={false}
      aria-label="Map of locations"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {items.map(({ id, name, country, lat, lng }) => (
        <Marker key={id} position={[lat, lng]} icon={pinIcon} title={name}>
          <Popup>
            <strong>{name}</strong>
            <br />
            {country}
          </Popup>
        </Marker>
      ))}
      <FitBounds items={items} />
    </MapContainer>
  );
}
