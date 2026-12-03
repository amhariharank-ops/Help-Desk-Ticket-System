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
  Avatar,
} from '@mui/material';
import { masterDataApi } from '../../api/masterDataApi';
import { Employee } from '../../types';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { useNotification } from '../../hooks/useNotification';

export const EmployeesPage: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { showError } = useNotification();

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setIsLoading(true);
        const data = await masterDataApi.getEmployees();
        setEmployees(data);
      } catch (err: any) {
        showError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  return (
    <Box>
      <Box sx={{mb:3}}>
        <Typography variant="h4" sx={{fontWeight:700}}>
          Employee Directory
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Corporate employees, department assignments, and roles
        </Typography>
      </Box>

      <Card>
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: '#f8fafc' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>Employee ID</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Employee</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Department</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Designation</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Role</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {employees.map((emp) => (
                  <TableRow key={emp._id} hover>
                    <TableCell sx={{ fontWeight: 600, color: 'primary.main' }}>
                      {emp.employeeId}
                    </TableCell>
                    <TableCell>
                      <Box sx={{display:"flex", alignItems:"center", gap:1.5}}>
                        <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: '0.85rem' }}>
                          {emp.user?.name?.charAt(0) || 'E'}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle2" sx={{fontWeight:600}}>
                            {emp.user?.name || 'N/A'}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {emp.user?.email}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>{emp.department?.name || '-'}</TableCell>
                    <TableCell>{emp.designation}</TableCell>
                    <TableCell>
                      <Chip
                        label={emp.user?.role?.replace('_', ' ')}
                        size="small"
                        variant="outlined"
                        color={emp.user?.role === 'ADMIN' ? 'error' : emp.user?.role === 'SUPPORT_ENGINEER' ? 'secondary' : 'default'}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={emp.isActive ? 'Active' : 'Inactive'}
                        color={emp.isActive ? 'success' : 'default'}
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
    </Box>
  );
};

export default EmployeesPage;
