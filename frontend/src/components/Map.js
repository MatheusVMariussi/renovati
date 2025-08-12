// src/components/Map.js

import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import useAuth from '../hooks/useAuth.js';

// Correção para um bug comum do Leaflet com o Webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

// Componente para centralizar o mapa quando os pontos mudam
const MapUpdater = ({ points }) => {
  const map = useMap();
  useEffect(() => {
    if (points && points.length > 0) {
      const { lat, lng } = points[0].geometry.location;
      map.setView([lat, lng], 14);
    }
  }, [points, map]);
  return null;
};

const Map = ({ points }) => {
  const { isAuthenticated, favorites, addFavorite, removeFavorite } = useAuth();
  const initialPosition = [-25.4284, -49.2733];

  const markers = points.map((point, index) => {
    const { lat, lng } = point.geometry.location;
    const isFavorited = favorites.some(fav => fav.address === point.formatted_address);

    const popupChildren = [
      React.createElement('b', { key: 'name' }, point.name),
      React.createElement('br', { key: 'br1' }),
      point.formatted_address,
    ];

    if (isAuthenticated) {
      popupChildren.push(React.createElement('br', { key: 'br2' }));
      popupChildren.push(
        React.createElement(
          'button',
          {
            key: 'fav-button',
            onClick: () => {
              if (isFavorited) {
                const favoriteToRemove = favorites.find(fav => fav.address === point.formatted_address);
                if (favoriteToRemove) removeFavorite(favoriteToRemove.id);
              } else {
                addFavorite(point);
              }
            },
            className: `mt-2 px-3 py-1 text-sm text-white rounded ${isFavorited ? 'bg-green-500 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'}`,
          },
          isFavorited ? 'Favorito ✔' : 'Favoritar'
        )
      );
    }

    return React.createElement(Marker, { key: index, position: [lat, lng] }, React.createElement(Popup, null, popupChildren));
  });

  return React.createElement(
    MapContainer,
    { center: initialPosition, zoom: 13, style: { height: '500px', width: '100%', borderRadius: '8px' } },
    React.createElement(TileLayer, {
      url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }),
    markers,
    React.createElement(MapUpdater, { points })
  );
};

export default Map;