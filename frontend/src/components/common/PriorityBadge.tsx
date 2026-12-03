import React from 'react';
import { Chip } from '@mui/material';
import { Priority } from '../../types';

interface PriorityBadgeProps {
  priority?: Priority;
  size?: 'small' | 'medium';
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({
  priority,
  size = 'small',
}) => {
  if (!priority) return null;

  return (
    <Chip
      label={`${priority.name} (${priority.slaHours}h)`}
      size={size}
      sx={{
        backgroundColor: `${priority.colorHex}20`,
        color: priority.colorHex,
        border: `1px solid ${priority.colorHex}`,
        fontWeight: 600,
        fontSize: '0.75rem',
      }}
    />
  );
};

export default PriorityBadge;
