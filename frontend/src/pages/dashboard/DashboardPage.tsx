import React, { useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
} from '@mui/material';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store';
import { fetchDashboardRequest } from '../../store/slices/dashboardSlice';
import { useAuth } from '../../hooks/useAuth';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { TicketStatus } from '../../types';

export const DashboardPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { stats, isLoading } = useAppSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchDashboardRequest());
  }, [dispatch]);

  if (isLoading || !stats) {
    return <LoadingSpinner message="Loading dashboard insights..." />;
  }

  const kpis = [
    {
      title: 'Total Tickets',
      value: stats.totalTickets,
      icon: <ConfirmationNumberIcon sx={{ fontSize: 32, color: '#2563eb' }} />,
      bg: '#eff6ff',
    },
    {
      title: 'Open & In Queue',
      value: (stats.statusCounts[TicketStatus.OPEN] || 0) + (stats.statusCounts[TicketStatus.ASSIGNED] || 0),
      icon: <PendingActionsIcon sx={{ fontSize: 32, color: '#0284c7' }} />,
      bg: '#f0f9ff',
    },
    {
      title: 'In Progress',
      value: stats.statusCounts[TicketStatus.IN_PROGRESS] || 0,
      icon: <AutorenewIcon sx={{ fontSize: 32, color: '#d97706' }} />,
      bg: '#fffbeb',
    },
    {
      title: 'Resolved',
      value: (stats.statusCounts[TicketStatus.RESOLVED] || 0) + (stats.statusCounts[TicketStatus.CLOSED] || 0),
      icon: <CheckCircleOutlineIcon sx={{ fontSize: 32, color: '#16a34a' }} />,
      bg: '#f0fdf4',
    },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }} gutterBottom>
          Dashboard Overview
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back, {user?.name}. Here is an overview of help desk activities.
        </Typography>
      </Box>

      
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {kpis.map((kpi, idx) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={idx}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', p: 3 }}>
                <Box
                  sx={{
                    bgcolor: kpi.bg,
                    p: 2,
                    borderRadius: 3,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mr: 2.5,
                  }}
                >
                  {kpi.icon}
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, textTransform: 'uppercase' }}>
                    {kpi.title}
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {kpi.value}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

    
      {stats.extraMetrics && Object.keys(stats.extraMetrics).length > 0 && (
        <Card sx={{ mb: 4, bgcolor: '#f8fafc' }}>
          <CardContent sx={{ p: 3 }}>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 700,
                mb: 3,
                textTransform: 'uppercase',
                textAlign: 'center',
                color: '#000000',
              }}
            >
              Role Metrics ({user?.role?.replace('_', ' ')})
            </Typography>

            <Grid container spacing={3}>
              {Object.entries(stats.extraMetrics).map(([key, val]) => (
                <Grid size={{ xs: 12, sm: 4 }} key={key}>
                  <Box
                    sx={{
                      textAlign: 'center',
                      p: 3,
                      border: '1px solid #e0e0e0',
                      borderRadius: 2,
                      backgroundColor: '#ffffff',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
                    }}
                  >
                    <Typography
                      variant="body1"
                      sx={{
                        fontWeight: 700,
                        color: '#000000',
                        mb: 1,
                      }}
                    >
                      {key
                        .replace(/([A-Z])/g, ' $1')
                        .replace(/^./, (char) => char.toUpperCase())}
                    </Typography>

                    <Typography
                      variant="h4"
                      sx={{
                        fontWeight: 700,
                        color: '#000000',
                      }}
                    >
                      {val as number}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      )}

    
      <Card>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Recent Tickets
            </Typography>
            <Button
              endIcon={<ArrowForwardIcon />}
              onClick={() => navigate('/tickets')}
              size="small"
            >
              View All Tickets
            </Button>
          </Box>

          <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e2e8f0' }}>
            <Table>
              <TableHead sx={{ bgcolor: '#f8fafc' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>Ticket #</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Title</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Department</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Priority</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Created By</TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align="right">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {stats.recentTickets && stats.recentTickets.length > 0 ? (
                  stats.recentTickets.map((ticket) => (
                    <TableRow key={ticket._id} hover>
                      <TableCell sx={{ fontWeight: 600, color: 'primary.main' }}>
                        {ticket.ticketNumber}
                      </TableCell>
                      <TableCell sx={{ maxWidth: 280, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {ticket.title}
                      </TableCell>
                      <TableCell>{ticket.department?.name || 'General'}</TableCell>
                      <TableCell>
                        <PriorityBadge priority={ticket.priority} />
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={ticket.status} />
                      </TableCell>
                      <TableCell>{ticket.createdBy?.name || 'User'}</TableCell>
                      <TableCell align="right">
                        <Button
                          variant="outlined"
                          size="small"
                          onClick={() => navigate(`/tickets/${ticket._id}`)}
                        >
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                      No tickets found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};

export default DashboardPage;