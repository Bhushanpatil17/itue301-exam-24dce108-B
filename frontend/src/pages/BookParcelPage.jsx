import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;

export default function BookParcelPage() {
  const { token } = useAuth();
  const [hubs, setHubs] = useState([]);
  const [originHubId, setOriginHubId] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [serviceType, setServiceType] = useState('standard');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [bookedTrackingId, setBookedTrackingId] = useState('');

  useEffect(() => {
    async function loadHubs() {
      try {
        const res = await fetch(`${API_URL}/hubs`);
        const data = await res.json();
        if (res.ok && data.hubs) {
          setHubs(data.hubs);
          const firstOperational = data.hubs.find((h) => h.isOperational);
          if (firstOperational) {
            setOriginHubId(firstOperational._id);
          }
        }
      } catch (err) {
        setError('Unable to load origin hubs.');
      }
    }
    loadHubs();
  }, []);

  // Derived value during render (not stored in separate state)
  const parsedWeight = parseFloat(weightKg);
  const baseCharge = parsedWeight > 0 ? 50 + 20 * parsedWeight : 0;
  const estimate =
    parsedWeight > 0
      ? Math.round(serviceType === 'express' ? baseCharge * 1.5 : baseCharge)
      : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBookedTrackingId('');
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/parcels`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          originHubId,
          destinationCity,
          weightKg: Number(weightKg),
          serviceType,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Booking failed');
      }

      setBookedTrackingId(data.parcel.trackingId);
      setDestinationCity('');
      setWeightKg('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '520px' }}>
      <div className="card">
        <h2>Book a Parcel</h2>

        {error && <p style={{ color: '#dc2626' }}>{error}</p>}
        {bookedTrackingId && (
          <div
            style={{
              backgroundColor: '#dcfce7',
              color: '#166534',
              padding: '10px 12px',
              borderRadius: '6px',
              marginBottom: '12px',
            }}
          >
            Parcel booked! Tracking ID: <strong>{bookedTrackingId}</strong>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Origin Hub</label>
            <select
              value={originHubId}
              onChange={(e) => setOriginHubId(e.target.value)}
              required
            >
              <option value="">-- Select Hub --</option>
              {hubs.map((hub) => (
                <option key={hub._id} value={hub._id}>
                  {hub.name} ({hub.city}){!hub.isOperational ? ' [Inactive]' : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Destination City</label>
            <input
              type="text"
              placeholder="e.g. Mumbai"
              value={destinationCity}
              onChange={(e) => setDestinationCity(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Weight (kg)</label>
            <input
              type="number"
              step="0.1"
              min="0.1"
              max="30"
              placeholder="0.1 - 30"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Service Type</label>
            <select
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
            >
              <option value="standard">Standard</option>
              <option value="express">Express (1.5x)</option>
            </select>
          </div>

          <p style={{ fontSize: '16px', fontWeight: 600 }}>
            Estimated charge: ₹{estimate}
          </p>

          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Booking...' : 'Book Parcel'}
          </button>
        </form>
      </div>
    </div>
  );
}
