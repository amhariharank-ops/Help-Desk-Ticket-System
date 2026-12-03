import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { masterDataApi } from '../../api/masterDataApi';
import axiosClient from '../../api/axiosClient';
import { Priority } from '../../types';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import PriorityBadge from '../../components/common/PriorityBadge';
import { useNotification } from '../../hooks/useNotification';

export const PrioritiesPage: React.FC = () => {
  const [priorities, setPriorities] = useState<Priority[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [name, setName] = useState('');
  const [slaHours, setSlaHours] = useState(24);
  const [colorHex, setColorHex] = useState('#2563eb');
  const { showSuccess, showError } = useNotification();

  const fetchPriorities = async () => {
    try {
      setIsLoading(true);
      const data = await masterDataApi.getPriorities();
      setPriorities(data);
    } catch (err: any) {
      showError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPriorities();
  }, []);

  const handleCreate = async () => {
    if (!name.trim()) return;
    try {
      await axiosClient.post('/priorities', {
        name,
        slaHours: Number(slaHours),
        colorHex,
      });
      showSuccess('Priority level created successfully');
      setName('');
      setSlaHours(24);
      setColorHex('#2563eb');
      setOpenModal(false);
      fetchPriorities();
    } catch (err: any) {
      showError(err.message);
    }
  };

  return (
    <Box>
      <Box sx={{display:"flex", justifyContent:"space-between", alignItems:"center", mb:3}}>
        <Box sx={{ textAlign: 'center', flex: 1 }}>
          <Typography variant="h4" sx={{fontWeight:700}}>
            Priorities & SLAs
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Define SLA target resolution times and visual urgency indicators
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenModal(true)}
        >
          Add Priority
        </Button>
      </Box>

      <Card>
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: '#f8fafc' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>Priority Name</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>SLA Target</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Preview Badge</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {priorities.map((p) => (
                  <TableRow key={p._id} hover>
                    <TableCell sx={{ fontWeight: 600 }}>{p.name}</TableCell>
                    <TableCell>{p.slaHours} hours</TableCell>
                    <TableCell>
                      <PriorityBadge priority={p} />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={p.isActive ? 'Active' : 'Inactive'}
                        color={p.isActive ? 'success' : 'default'}
                        size="small"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>

      <Dialog open={openModal} onClose={() => setOpenModal(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{fontWeight:700}}>Add Priority Level</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Priority Name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            margin="normal"
          />
          <TextField
            fullWidth
            type="number"
            label="SLA Target (Hours) *"
            value={slaHours}
            onChange={(e) => setSlaHours(Number(e.target.value))}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Color Hex Code"
            value={colorHex}
            onChange={(e) => setColorHex(e.target.value)}
            margin="normal"
            helperText="e.g. #f44336 for Red, #ff9800 for Orange, #4caf50 for Green"
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpenModal(false)}>Cancel</Button>
          <Button onClick={handleCreate} variant="contained" disabled={!name.trim()}>
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PrioritiesPage;
