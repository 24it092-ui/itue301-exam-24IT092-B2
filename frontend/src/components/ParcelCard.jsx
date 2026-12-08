const STATUS_COLOURS = {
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
  const badgeColor = STATUS_COLOURS[status] || '#6b7280';

  return (
    <div className="card">
      <div className="parcel-card-header">
        <div>
          <span className="parcel-tracking-id">{trackingId}</span>
          {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
        </div>
        <span className="status-pill" style={{ backgroundColor: badgeColor }}>
          {status}
        </span>
      </div>

      <div className="parcel-details">
        <p>
          <strong>Destination:</strong> {destinationCity}
        </p>
        <p>
          <strong>Weight:</strong> {weightKg} kg
        </p>
        <p>
          <strong>Service:</strong> {serviceType}
        </p>
        <p>
          <strong>Charge:</strong> ₹{charge}
        </p>
      </div>

      {status === 'booked' && (
        <div style={{ marginTop: '0.85rem' }}>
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
