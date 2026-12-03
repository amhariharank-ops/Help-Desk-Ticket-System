import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Divider,
  Button,
  Stepper,
  Step,
  StepLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Avatar,
  Paper,
  Chip,
  Alert,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import LockIcon from '@mui/icons-material/Lock';
import RefreshIcon from '@mui/icons-material/Refresh';
import SendIcon from '@mui/icons-material/Send';
import { useParams, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import { useAppDispatch, useAppSelector } from '../../store';
import {
  fetchTicketDetailRequest,
  updateStatusRequest,
  assignTicketRequest,
  deleteTicketRequest,
} from '../../store/slices/ticketSlice';
import {
  fetchCommentsRequest,
  addCommentRequest,
} from '../../store/slices/commentSlice';
import { fetchMasterDataRequest } from '../../store/slices/masterDataSlice';
import { useAuth } from '../../hooks/useAuth';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ConfirmDialog from '../../components/feedback/ConfirmDialog';
import { TicketStatus } from '../../types';
import { commentValidationSchema } from '../../validations';

const WORKFLOW_STEPS: TicketStatus[] = [
  TicketStatus.OPEN,
  TicketStatus.ASSIGNED,
  TicketStatus.IN_PROGRESS,
  TicketStatus.RESOLVED,
  TicketStatus.CLOSED,
];

export const TicketDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user, isAdmin, isEngineer, isEmployee } = useAuth();

  const { selectedTicket: ticket, isLoading } = useAppSelector(
    (state) => state.tickets,
  );
  const { comments, isSubmitting: isSubmittingComment } = useAppSelector(
    (state) => state.comments,
  );
  const { supportEngineers } = useAppSelector((state) => state.masterData);

  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [selectedEngineer, setSelectedEngineer] = useState('');
  const [resolveDialogOpen, setResolveDialogOpen] = useState(false);
  const [resolutionNotes, setResolutionNotes] = useState('');
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);

  useEffect(() => {
    if (id) {
      dispatch(fetchTicketDetailRequest(id));
      dispatch(fetchCommentsRequest(id));
      dispatch(fetchMasterDataRequest());
    }
  }, [id, dispatch]);

  const commentFormik = useFormik({
    initialValues: {
      comment: '',
      isInternalNote: false,
    },
    validationSchema: commentValidationSchema,
    onSubmit: (values, { resetForm }) => {
      if (!id) return;
      dispatch(
        addCommentRequest({
          ticketId: id,
          payload: {
            comment: values.comment,
            isInternalNote: values.isInternalNote,
          },
          onSuccess: () => resetForm(),
        }),
      );
    },
  });

  if (isLoading || !ticket) {
    return <LoadingSpinner message="Loading ticket details..." />;
  }

  const currentStepIndex = WORKFLOW_STEPS.indexOf(ticket.status);

  
  const handleAssign = () => {
    if (!id || !selectedEngineer) return;
    dispatch(
      assignTicketRequest({
        id,
        assignedTo: selectedEngineer,
        onSuccess: () => setAssignDialogOpen(false),
      }),
    );
  };

  const handleStartProgress = () => {
    if (!id) return;
    dispatch(
      updateStatusRequest({
        id,
        status: TicketStatus.IN_PROGRESS,
      }),
    );
  };

  const handleResolve = () => {
    if (!id || !resolutionNotes.trim()) return;
    dispatch(
      updateStatusRequest({
        id,
        status: TicketStatus.RESOLVED,
        resolutionNotes,
        onSuccess: () => setResolveDialogOpen(false),
      }),
    );
  };

  const handleClose = () => {
    if (!id) return;
    dispatch(
      updateStatusRequest({
        id,
        status: TicketStatus.CLOSED,
      }),
    );
  };

  const handleReopen = () => {
    if (!id) return;
    dispatch(
      updateStatusRequest({
        id,
        status: TicketStatus.REOPENED,
      }),
    );
  };

  const handleDelete = () => {
    if (!id) return;
    dispatch(
      deleteTicketRequest({
        id,
        onSuccess: () => navigate('/tickets'),
      }),
    );
  };

  return (
    <Box>
      
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/tickets')}
            color="inherit"
          >
            Back
          </Button>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            {ticket.ticketNumber} - {ticket.title}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
          <StatusBadge status={ticket.status} size="medium" />
          <PriorityBadge priority={ticket.priority} size="medium" />
          {isAdmin && (
            <Button
              variant="outlined"
              color="error"
              size="small"
              onClick={() => setDeleteConfirmOpen(true)}
            >
              Delete
            </Button>
          )}
        </Box>
      </Box>

      
      <Card sx={{ mb: 4 }}>
        <CardContent sx={{ py: 3 }}>
          <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 700, mb: 2, textTransform: 'uppercase' }}>
            Workflow Lifecycle
          </Typography>
          <Stepper
            activeStep={currentStepIndex !== -1 ? currentStepIndex : 0}
            alternativeLabel
          >
            {WORKFLOW_STEPS.map((stepStatus) => (
              <Step key={stepStatus}>
                <StepLabel>
                  <Typography variant="caption" sx={{ fontWeight: 600 }}>
                    {stepStatus.replace('_', ' ')}
                  </Typography>
                </StepLabel>
              </Step>
            ))}
          </Stepper>

          {ticket.status === TicketStatus.REOPENED && (
            <Alert severity="warning" sx={{ mt: 2 }}>
              This ticket has been <strong>REOPENED</strong> for further investigation.
            </Alert>
          )}
        </CardContent>
      </Card>

      
      <Card sx={{ mb: 4, bgcolor: '#f8fafc' }}>
        <CardContent sx={{ p: 2.5 }}>
          <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 700, mb: 1.5 }}>
            Available Workflow Actions
          </Typography>
          <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap',justifyContent: 'center',alignItems: 'center',}}>
          
            {(isAdmin || isEngineer) && (
              <Button
                variant="contained"
                color="primary"
                startIcon={<PersonAddIcon />}
                onClick={() => setAssignDialogOpen(true)}
              >
                {ticket.assignedTo ? 'Reassign Ticket' : 'Assign Ticket'}
              </Button>
            )}

            
            {(isAdmin || isEngineer) &&
              (ticket.status === TicketStatus.ASSIGNED ||
                ticket.status === TicketStatus.REOPENED) && (
                <Button
                  variant="contained"
                  color="warning"
                  startIcon={<PlayArrowIcon />}
                  onClick={handleStartProgress}
                >
                  Start Progress
                </Button>
              )}

          
            {(isAdmin || isEngineer) &&
              ticket.status === TicketStatus.IN_PROGRESS && (
                <Button
                  variant="contained"
                  color="success"
                  startIcon={<CheckCircleIcon />}
                  onClick={() => setResolveDialogOpen(true)}
                >
                  Resolve Ticket
                </Button>
              )}

          
            {(isAdmin ||
              ticket.createdBy._id === user?.userId ||
              ticket.status === TicketStatus.RESOLVED) &&
              ticket.status !== TicketStatus.CLOSED && (
                <Button
                  variant="contained"
                  color="inherit"
                  startIcon={<LockIcon />}
                  onClick={handleClose}
                >
                  Close Ticket
                </Button>
              )}

            
            {ticket.status === TicketStatus.CLOSED && (
              <Button
                variant="outlined"
                color="error"
                startIcon={<RefreshIcon />}
                onClick={handleReopen}
              >
                Reopen Ticket
              </Button>
            )}
          </Box>
        </CardContent>
      </Card>

    
      <Grid container spacing={4}>
        
        <Grid size={{ xs: 12, md: 7 }}>
          <Card sx={{ mb: 4 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
                Ticket Description
              </Typography>
              <Typography
                variant="body1"
                sx={{ whiteSpace: 'pre-line', color: 'text.primary', mb: 3 }}
              >
                {ticket.description}
              </Typography>

              {ticket.resolutionNotes && (
                <Box sx={{ bgcolor: '#f0fdf4', p: 2, borderRadius: 2, border: '1px solid #bbf7d0', mb: 2 }}>
                  <Typography variant="subtitle2" color="success.dark" sx={{ fontWeight: 700 }}>
                    Resolution Notes:
                  </Typography>
                  <Typography variant="body2" color="text.primary">
                    {ticket.resolutionNotes}
                  </Typography>
                  {ticket.resolvedAt && (
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                      Resolved on: {new Date(ticket.resolvedAt).toLocaleString()}
                    </Typography>
                  )}
                </Box>
              )}
            </CardContent>
          </Card>

          
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
                Activity & Discussion ({comments.length})
              </Typography>

              
              <Box sx={{ my: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
                {comments.length > 0 ? (
                  comments.map((c) => (
                    <Paper
                      key={c._id}
                      elevation={0}
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        border: '1px solid',
                        borderColor: c.isInternalNote ? '#fde047' : '#e2e8f0',
                        bgcolor: c.isInternalNote ? '#fefce8' : '#ffffff',
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Avatar sx={{ width: 28, height: 28, fontSize: '0.8rem', bgcolor: 'primary.main' }}>
                            {c.author?.name?.charAt(0) || 'U'}
                          </Avatar>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            {c.author?.name}
                          </Typography>
                          <Chip
                            label={c.author?.role?.replace('_', ' ')}
                            size="small"
                            variant="outlined"
                            sx={{ fontSize: '0.65rem', height: 20 }}
                          />
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {c.isInternalNote && (
                            <Chip
                              label="Internal Note"
                              size="small"
                              color="warning"
                              sx={{ fontSize: '0.65rem', height: 20 }}
                            />
                          )}
                          <Typography variant="caption" color="text.secondary">
                            {new Date(c.createdAt).toLocaleString()}
                          </Typography>
                        </Box>
                      </Box>
                      <Typography variant="body2" sx={{ whiteSpace: 'pre-line', pl: 4.5 }}>
                        {c.comment}
                      </Typography>
                    </Paper>
                  ))
                ) : (
                  <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
                    No comments yet. Start the conversation below.
                  </Typography>
                )}
              </Box>

              <Divider sx={{ my: 2 }} />

              
              <form onSubmit={commentFormik.handleSubmit}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  id="comment"
                  name="comment"
                  placeholder="Write a reply or status update..."
                  value={commentFormik.values.comment}
                  onChange={commentFormik.handleChange}
                  onBlur={commentFormik.handleBlur}
                  error={
                    commentFormik.touched.comment &&
                    Boolean(commentFormik.errors.comment)
                  }
                  helperText={
                    commentFormik.touched.comment &&
                    commentFormik.errors.comment
                  }
                />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1.5 }}>
                  {!isEmployee ? (
                    <FormControlLabel
                      control={
                        <Checkbox
                          id="isInternalNote"
                          name="isInternalNote"
                          checked={commentFormik.values.isInternalNote}
                          onChange={commentFormik.handleChange}
                          color="warning"
                        />
                      }
                      label={
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                          Internal Note (staff only)
                        </Typography>
                      }
                    />
                  ) : (
                    <Box />
                  )}

                  <Button
                    type="submit"
                    variant="contained"
                    endIcon={<SendIcon />}
                    disabled={isSubmittingComment}
                  >
                    Post Comment
                  </Button>
                </Box>
              </form>
            </CardContent>
          </Card>
        </Grid>

        
        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ mb: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 700, textTransform: 'uppercase', mb: 2 }}>
                Ticket Properties
              </Typography>

              <Grid container spacing={2}>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="caption" color="text.secondary">
                    Department
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {ticket.department?.name || '-'}
                  </Typography>
                </Grid>

                <Grid size={{ xs: 6 }}>
                  <Typography variant="caption" color="text.secondary">
                    Category
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {ticket.category?.name || '-'}
                  </Typography>
                </Grid>

                <Grid size={{xs:6}}>
                  <Typography variant="caption" color="text.secondary">
                    Created By
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {ticket.createdBy?.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {ticket.createdBy?.email}
                  </Typography>
                </Grid>

                <Grid size={{xs:6}}>
                  <Typography variant="caption" color="text.secondary">
                    Assigned Engineer
                  </Typography>
                  <Typography variant="body2" color={ticket.assignedTo ? 'text.primary' : 'warning.main'} sx={{ fontWeight: 600 }}>
                    {ticket.assignedTo ? ticket.assignedTo.name : 'Unassigned'}
                  </Typography>
                  {ticket.assignedTo && (
                    <Typography variant="caption" color="text.secondary">
                      {ticket.assignedTo.email}
                    </Typography>
                  )}
                </Grid>

                <Grid size={{xs:6}}>
                  <Typography variant="caption" color="text.secondary">
                    Created At
                  </Typography>
                  <Typography variant="body2">
                    {new Date(ticket.createdAt).toLocaleString()}
                  </Typography>
                </Grid>

                <Grid size={{xs:6}}>
                  <Typography variant="caption" color="text.secondary">
                    Last Updated
                  </Typography>
                  <Typography variant="body2">
                    {new Date(ticket.updatedAt).toLocaleString()}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      
      <Dialog
        open={assignDialogOpen}
        onClose={() => setAssignDialogOpen(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 700 }}>Assign Support Engineer</DialogTitle>
        <DialogContent>
          <TextField
            select
            fullWidth
            label="Select Support Engineer"
            value={selectedEngineer}
            onChange={(e) => setSelectedEngineer(e.target.value)}
            margin="normal"
          >
            {supportEngineers.map((eng) => (
              <MenuItem key={eng._id || eng.userId} value={eng._id || eng.userId}>
                {eng.name} ({eng.email})
              </MenuItem>
            ))}
          </TextField>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setAssignDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleAssign}
            variant="contained"
            disabled={!selectedEngineer}
          >
            Assign
          </Button>
        </DialogActions>
      </Dialog>

      
      <Dialog
        open={resolveDialogOpen}
        onClose={() => setResolveDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 700 }}>Resolve Ticket</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Please document the resolution steps taken before marking this ticket resolved.
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Resolution Notes *"
            value={resolutionNotes}
            onChange={(e) => setResolutionNotes(e.target.value)}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setResolveDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleResolve}
            variant="contained"
            color="success"
            disabled={!resolutionNotes.trim()}
          >
            Mark Resolved
          </Button>
        </DialogActions>
      </Dialog>

    
      <ConfirmDialog
        open={deleteConfirmOpen}
        title="Delete Ticket"
        message="Are you sure you want to delete this ticket? This action cannot be undone."
        confirmText="Delete"
        confirmColor="error"
        onConfirm={handleDelete}
        onCancel={() => setDeleteConfirmOpen(false)}
      />
    </Box>
  );
};

export default TicketDetailPage;
