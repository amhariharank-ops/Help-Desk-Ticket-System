import axiosClient from './axiosClient';
import { Ticket, TicketStatus } from '../types';

export interface CreateTicketPayload {
  title: string;
  description: string;
  department: string;
  category: string;
  priority: string;
}

export interface FilterTicketParams {
  status?: TicketStatus;
  department?: string;
  category?: string;
  priority?: string;
  search?: string;
}

export const ticketApi = {
  getTickets: (params?: FilterTicketParams): Promise<Ticket[]> => {
    return axiosClient.get('/tickets', { params });
  },
  getTicketById: (id: string): Promise<Ticket> => {
    return axiosClient.get(`/tickets/${id}`);
  },
  createTicket: (payload: CreateTicketPayload): Promise<Ticket> => {
    return axiosClient.post('/tickets', payload);
  },
  updateStatus: (
    id: string,
    status: TicketStatus,
    resolutionNotes?: string,
  ): Promise<Ticket> => {
    return axiosClient.patch(`/tickets/${id}/status`, {
      status,
      resolutionNotes,
    });
  },
  assignTicket: (id: string, assignedTo: string): Promise<Ticket> => {
    return axiosClient.patch(`/tickets/${id}/assign`, { assignedTo });
  },
  deleteTicket: (id: string): Promise<{ message: string }> => {
    return axiosClient.delete(`/tickets/${id}`);
  },
};
