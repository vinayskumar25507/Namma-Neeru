const LABELS = {
  pending: 'Pending',
  assigned: 'Assigned',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
  open: 'Open',
  reviewed: 'Reviewed',
  action_taken: 'Action Taken',
  critical: 'Critical',
  normal: 'Normal',
  verified: 'Verified',
  unverified: 'Pending Verification',
};

export default function StatusBadge({ status }) {
  return (
    <span className={`badge badge-${status}`}>
      {LABELS[status] || status}
    </span>
  );
}
