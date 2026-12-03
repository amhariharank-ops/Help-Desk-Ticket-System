import React from 'react';
import { Chip } from '@mui/material';
import { TicketStatus } from '../../types';

interface StatusBadgeProps {
  status: TicketStatus;
  size?: 'small' | 'medium';
}

const statusColorMap: Record<
  TicketStatus,
  { label: string; color: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' }
> = {
  [TicketStatus.OPEN]: { label: 'Open', color: 'info' },
  [TicketStatus.ASSIGNED]: { label: 'Assigned', color: 'primary' },
  [TicketStatus.IN_PROGRESS]: { label: 'In Progress', color: 'warning' },
  [TicketStatus.RESOLVED]: { label: 'Resolved', color: 'success' },
  [TicketStatus.CLOSED]: { label: 'Closed', color: 'default' },
  [TicketStatus.REOPENED]: { label: 'Reopened', color: 'error' },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'small' }) => {
  const config = statusColorMap[status] || { label: status, color: 'default' };

  return (
    <Chip
      label={config.label}
      color={config.color}
      size={size}
      variant="filled"
      sx={{ fontWeight: 600, fontSize: '0.75rem' }}
    />
  );
};

export default StatusBadge;
