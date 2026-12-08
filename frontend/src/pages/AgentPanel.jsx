export default function AgentPanel() {
  return (
    <div className="container">
      <div className="card">
        <h2>Delivery Agent Panel</h2>
        <p style={{ marginTop: '0.5rem', color: '#475569' }}>
          Agent workspace for managing parcel status transitions (booked → in-transit →
          out-for-delivery → delivered) and toggling hub operational status.
        </p>
        <div
          style={{
            marginTop: '1rem',
            padding: '1rem',
            background: '#f8fafc',
            border: '1px dashed #94a3b8',
            borderRadius: '6px',
          }}
        >
          <strong>Status Update Queue:</strong> Placeholder for parcel status updates and hub
          controls.
        </div>
      </div>
    </div>
  );
}
