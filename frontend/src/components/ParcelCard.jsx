const STATUS_COLORS = {
  booked: '#2563eb',
  'in-transit': '#ea580c',
  'out-for-delivery': '#7c3aed',
  delivered: '#16a34a',
  cancelled: '#6b7280',
};

export default function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const badgeColor = STATUS_COLORS[status] || '#6b7280';

  return (
    <div className="card">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '8px',
        }}
      >
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <strong>{trackingId}</strong>
          {serviceType === 'express' && (
            <span
              style={{
                backgroundColor: '#fef3c7',
                color: '#b45309',
                padding: '2px 8px',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: 700,
              }}
            >
              EXPRESS
            </span>
          )}
        </div>

        <span
          style={{
            backgroundColor: badgeColor,
            color: '#ffffff',
            padding: '4px 10px',
            borderRadius: '999px',
            fontSize: '12px',
            fontWeight: 600,
            textTransform: 'capitalize',
          }}
        >
          {status}
        </span>
      </div>

      <p style={{ margin: '4px 0' }}>
        <strong>Destination:</strong> {destinationCity}
      </p>
      <p style={{ margin: '4px 0' }}>
        <strong>Weight:</strong> {weightKg} kg &nbsp;|&nbsp;{' '}
        <strong>Service:</strong> {serviceType} &nbsp;|&nbsp;{' '}
        <strong>Charge:</strong> ₹{charge}
      </p>

      {status === 'booked' && (
        <div style={{ marginTop: '10px' }}>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => onCancel(trackingId)}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
