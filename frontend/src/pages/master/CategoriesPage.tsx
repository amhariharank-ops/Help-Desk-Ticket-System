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
  MenuItem,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { masterDataApi } from '../../api/masterDataApi';
import axiosClient from '../../api/axiosClient';
import { Category, Department } from '../../types';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { useNotification } from '../../hooks/useNotification';

export const CategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [name, setName] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [description, setDescription] = useState('');
  const { showSuccess, showError } = useNotification();

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [cats, depts] = await Promise.all([
        masterDataApi.getCategories(),
        masterDataApi.getDepartments(),
      ]);
      setCategories(cats);
      setDepartments(depts);
    } catch (err: any) {
      showError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = async () => {
    if (!name.trim() || !departmentId) return;
    try {
      await axiosClient.post('/categories', {
        name,
        department: departmentId,
        description,
      });
      showSuccess('Category created successfully');
      setName('');
      setDepartmentId('');
      setDescription('');
      setOpenModal(false);
      fetchData();
    } catch (err: any) {
      showError(err.message);
    }
  };

  return (
    <Box>
      <Box sx={{display:"flex", justifyContent:"space-between", alignItems:"center", mb:3}}>
        <Box sx={{ textAlign: 'center', flex: 1 }}>
          <Typography variant="h4" sx={{fontWeight:700}}>
            Categories
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage ticket issue categories grouped by department
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenModal(true)}
        >
          Add Category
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
                  <TableCell sx={{ fontWeight: 600 }}>Category Name</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Department</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Description</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {categories.map((cat) => (
                  <TableRow key={cat._id} hover>
                    <TableCell sx={{ fontWeight: 600 }}>{cat.name}</TableCell>
                    <TableCell>
                      {typeof cat.department === 'string'
                        ? cat.department
                        : cat.department?.name || '-'}
                    </TableCell>
                    <TableCell>{cat.description || '-'}</TableCell>
                    <TableCell>
                      <Chip
                        label={cat.isActive ? 'Active' : 'Inactive'}
                        color={cat.isActive ? 'success' : 'default'}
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
        <DialogTitle sx={{fontWeight:700}}>Add Category</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Category Name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            margin="normal"
          />
          <TextField
            fullWidth
            select
            label="Department *"
            value={departmentId}
            onChange={(e) => setDepartmentId(e.target.value)}
            margin="normal"
          >
            {departments.map((d) => (
              <MenuItem key={d._id} value={d._id}>
                {d.name}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            margin="normal"
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpenModal(false)}>Cancel</Button>
          <Button
            onClick={handleCreate}
            variant="contained"
            disabled={!name.trim() || !departmentId}
          >
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CategoriesPage;
