import React, { useState } from 'react';

function App() {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const getLocation = () => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser.');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">
          Mobile Location Finder
        </h1>

        <button
          onClick={getLocation}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-3 px-4 rounded-lg transition duration-200 mb-4"
        >
          {loading ? 'Getting Location...' : 'Find My Location'}
        </button>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
            <p className="font-medium">Error:</p>
            <p>{error}</p>
          </div>
        )}

        {location && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
            <h2 className="font-medium mb-2">Your Location:</h2>
            <div className="space-y-1 text-sm">
              <p><span className="font-medium">Latitude:</span> {location.latitude.toFixed(6)}</p>
              <p><span className="font-medium">Longitude:</span> {location.longitude.toFixed(6)}</p>
              <p><span className="font-medium">Accuracy:</span> ±{location.accuracy.toFixed(0)} meters</p>
            </div>
          </div>
        )}

        <div className="mt-4 text-xs text-gray-500 text-center">
          <p>This app uses your browser's geolocation API to find your current location.</p>
          <p>You will be prompted to allow location access.</p>
        </div>
      </div>
    </div>
  );
}

export default App;
