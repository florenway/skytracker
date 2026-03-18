import { useState, useCallback } from 'react';

const useGeolocation = () => {
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const requestLocation = useCallback(
    () =>
      new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
          const err = new Error('Геолокация не поддерживается вашим браузером.');
          setError(err.message);
          reject(err);
          return;
        }

        setLoading(true);
        setError(null);

        navigator.geolocation.getCurrentPosition(
          (position) => {
            const coords = {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            };
            setLatitude(coords.latitude);
            setLongitude(coords.longitude);
            setLoading(false);
            resolve(coords);
          },
          (geoError) => {
            let message = 'Не удалось получить доступ к вашему местоположению.';
            if (geoError.code === geoError.PERMISSION_DENIED) {
              message =
                'Доступ к геолокации был отклонён. Разрешите доступ в настройках браузера и системы.';
            } else if (geoError.code === geoError.POSITION_UNAVAILABLE) {
              message = 'Информация о местоположении недоступна.';
            } else if (geoError.code === geoError.TIMEOUT) {
              message = 'Превышено время ожидания получения местоположения.';
            }

            setError(message);
            setLoading(false);
            reject(new Error(message));
          },
          {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 60000,
          },
        );
      }),
    [],
  );

  return {
    latitude,
    longitude,
    error,
    loading,
    requestLocation,
  };
};

export default useGeolocation;

