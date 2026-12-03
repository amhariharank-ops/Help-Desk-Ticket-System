import React, { useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  CircularProgress,
  Grid,
} from '@mui/material';
import { useFormik } from 'formik';
import { createTicketValidationSchema } from '../../validations';
import { useAppDispatch, useAppSelector } from '../../store';
import { fetchMasterDataRequest } from '../../store/slices/masterDataSlice';
import { useTickets } from '../../hooks/useTickets';

interface CreateTicketModalProps {
  open: boolean;
  onClose: () => void;
}

export const CreateTicketModal: React.FC<CreateTicketModalProps> = ({
  open,
  onClose,
}) => {
  const dispatch = useAppDispatch();
  const { createTicket, isSubmitting } = useTickets();
  const { departments, categories, priorities } = useAppSelector(
    (state) => state.masterData,
  );

  useEffect(() => {
    if (open) {
      dispatch(fetchMasterDataRequest());
    }
  }, [open, dispatch]);

  const formik = useFormik({
    initialValues: {
      title: '',
      description: '',
      department: '',
      category: '',
      priority: '',
    },
    validationSchema: createTicketValidationSchema,
    onSubmit: (values) => {
      createTicket(values, () => {
        formik.resetForm();
        onClose();
      });
    },
  });

  const availableCategories = categories.filter(
    (cat) =>
      !formik.values.department ||
      (typeof cat.department === 'string'
        ? cat.department === formik.values.department
        : cat.department?._id === formik.values.department),
  );

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{fontWeight:700}}>Create New Support Ticket</DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                id="title"
                name="title"
                label="Ticket Title / Summary"
                placeholder="Brief summary of the issue"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.title && Boolean(formik.errors.title)}
                helperText={formik.touched.title && formik.errors.title}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                select
                id="department"
                name="department"
                label="Department"
                value={formik.values.department}
                onChange={(e) => {
                  formik.handleChange(e);
                  formik.setFieldValue('category', '');
                }}
                onBlur={formik.handleBlur}
                error={formik.touched.department && Boolean(formik.errors.department)}
                helperText={formik.touched.department && formik.errors.department}
              >
                {departments.map((dept) => (
                  <MenuItem key={dept._id} value={dept._id}>
                    {dept.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                select
                id="category"
                name="category"
                label="Category"
                disabled={!formik.values.department}
                value={formik.values.category}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.category && Boolean(formik.errors.category)}
                helperText={
                  (formik.touched.category && formik.errors.category) ||
                  (!formik.values.department ? 'Select department first' : '')
                }
              >
                {availableCategories.map((cat) => (
                  <MenuItem key={cat._id} value={cat._id}>
                    {cat.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                select
                id="priority"
                name="priority"
                label="Priority Level"
                value={formik.values.priority}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.priority && Boolean(formik.errors.priority)}
                helperText={formik.touched.priority && formik.errors.priority}
              >
                {priorities.map((p) => (
                  <MenuItem key={p._id} value={p._id}>
                    {p.name} (SLA: {p.slaHours} hours)
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                multiline
                rows={4}
                id="description"
                name="description"
                label="Detailed Description"
                placeholder="Explain the symptoms, steps to reproduce, or any error codes..."
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.description && Boolean(formik.errors.description)}
                helperText={formik.touched.description && formik.errors.description}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={onClose} color="inherit" disabled={isSubmitting}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              'Submit Ticket'
            )}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default CreateTicketModal;
