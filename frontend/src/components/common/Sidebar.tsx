import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  Typography,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import PeopleIcon from '@mui/icons-material/People';
import BusinessIcon from '@mui/icons-material/Business';
import CategoryIcon from '@mui/icons-material/Category';
import FlagIcon from '@mui/icons-material/Flag';
import PersonIcon from '@mui/icons-material/Person';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  width?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  open,
  onClose,
  width = 250,
}) => {
  const { isAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigate = (path: string) => {
    navigate(path);
    if (window.innerWidth < 900) {
      onClose();
    }
  };

  const isActive = (path: string) => {
    if (path === '/tickets') {
      return location.pathname.startsWith('/tickets');
    }
    return location.pathname === path;
  };

  return (
    <Drawer
      variant="temporary"
      open={open}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      sx={{
        '& .MuiDrawer-paper': {
          width,
          boxSizing: 'border-box',
          backgroundColor: '#0f172a',
          color: '#e2e8f0',
          borderRight: 'none',
        },
      }}
    >
      <Box sx={{ p: 2.5 }}>
        <div style={{ fontSize: '20px', fontWeight: 700, color: '#38bdf8' }}>
           HelpDesk System
        </div>
        <Typography component="span" variant="caption" color="#94a3b8">
          Ticket Management Portal
        </Typography>
      </Box>

      <Divider sx={{ borderColor: '#334155' }} />

      <List sx={{ px: 1.5, py: 2 }}>
        <ListItem disablePadding sx={{ mb: 0.5 }}>
          <ListItemButton
            selected={isActive('/dashboard')}
            onClick={() => handleNavigate('/dashboard')}
            sx={{
              borderRadius: 2,
              '&.Mui-selected': {
                backgroundColor: '#1e293b',
                color: '#38bdf8',
                '& .MuiListItemIcon-root': { color: '#38bdf8' },
              },
              '&:hover': { backgroundColor: '#1e293b' },
            }}
          >
            <ListItemIcon sx={{ color: '#94a3b8', minWidth: 40 }}>
              <DashboardIcon />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding sx={{ mb: 0.5 }}>
          <ListItemButton
            selected={isActive('/tickets')}
            onClick={() => handleNavigate('/tickets')}
            sx={{
              borderRadius: 2,
              '&.Mui-selected': {
                backgroundColor: '#1e293b',
                color: '#38bdf8',
                '& .MuiListItemIcon-root': { color: '#38bdf8' },
              },
              '&:hover': { backgroundColor: '#1e293b' },
            }}
          >
            <ListItemIcon sx={{ color: '#94a3b8', minWidth: 40 }}>
              <ConfirmationNumberIcon />
            </ListItemIcon>
            <ListItemText primary="Tickets" />
          </ListItemButton>
        </ListItem>

        {isAdmin && (
          <>
            <Box sx={{px:2, pt:2, pb:0.5}}>
              <Typography variant="caption" color="#64748b" sx={{textTransform:"uppercase",fontWeight:700}}>
                Administration
              </Typography>
            </Box>

            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                selected={isActive('/employees')}
                onClick={() => handleNavigate('/employees')}
                sx={{
                  borderRadius: 2,
                  '&.Mui-selected': {
                    backgroundColor: '#1e293b',
                    color: '#38bdf8',
                    '& .MuiListItemIcon-root': { color: '#38bdf8' },
                  },
                  '&:hover': { backgroundColor: '#1e293b' },
                }}
              >
                <ListItemIcon sx={{ color: '#94a3b8', minWidth: 40 }}>
                  <PeopleIcon />
                </ListItemIcon>
                <ListItemText primary="Employees" />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                selected={isActive('/departments')}
                onClick={() => handleNavigate('/departments')}
                sx={{
                  borderRadius: 2,
                  '&.Mui-selected': {
                    backgroundColor: '#1e293b',
                    color: '#38bdf8',
                    '& .MuiListItemIcon-root': { color: '#38bdf8' },
                  },
                  '&:hover': { backgroundColor: '#1e293b' },
                }}
              >
                <ListItemIcon sx={{ color: '#94a3b8', minWidth: 40 }}>
                  <BusinessIcon />
                </ListItemIcon>
                <ListItemText primary="Departments" />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                selected={isActive('/categories')}
                onClick={() => handleNavigate('/categories')}
                sx={{
                  borderRadius: 2,
                  '&.Mui-selected': {
                    backgroundColor: '#1e293b',
                    color: '#38bdf8',
                    '& .MuiListItemIcon-root': { color: '#38bdf8' },
                  },
                  '&:hover': { backgroundColor: '#1e293b' },
                }}
              >
                <ListItemIcon sx={{ color: '#94a3b8', minWidth: 40 }}>
                  <CategoryIcon />
                </ListItemIcon>
                <ListItemText primary="Categories" />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                selected={isActive('/priorities')}
                onClick={() => handleNavigate('/priorities')}
                sx={{
                  borderRadius: 2,
                  '&.Mui-selected': {
                    backgroundColor: '#1e293b',
                    color: '#38bdf8',
                    '& .MuiListItemIcon-root': { color: '#38bdf8' },
                  },
                  '&:hover': { backgroundColor: '#1e293b' },
                }}
              >
                <ListItemIcon sx={{ color: '#94a3b8', minWidth: 40 }}>
                  <FlagIcon />
                </ListItemIcon>
                <ListItemText primary="Priorities" />
              </ListItemButton>
            </ListItem>
          </>
        )}

        <Box sx={{px:2, pt:2, pb:0.5}}>
          <Typography
           component="div" 
           variant="caption" 
           sx={{fontWeight:700,textTransform:"uppercase"}} 
           color="#64748b" 
           >
            Settings
          </Typography>
        </Box>

        <ListItem disablePadding sx={{ mb: 0.5 }}>
          <ListItemButton
            selected={isActive('/profile')}
            onClick={() => handleNavigate('/profile')}
            sx={{
              borderRadius: 2,
              '&.Mui-selected': {
                backgroundColor: '#1e293b',
                color: '#38bdf8',
                '& .MuiListItemIcon-root': { color: '#38bdf8' },
              },
              '&:hover': { backgroundColor: '#1e293b' },
            }}
          >
            <ListItemIcon sx={{ color: '#94a3b8', minWidth: 40 }}>
              <PersonIcon />
            </ListItemIcon>
            <ListItemText primary="Profile" />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar;