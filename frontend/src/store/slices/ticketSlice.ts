import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Ticket, TicketStatus } from '../../types';
import { CreateTicketPayload, FilterTicketParams } from '../../api/ticketApi';

interface TicketState {
  tickets: Ticket[];
  selectedTicket: Ticket | null;
  filters: FilterTicketParams;
  isLoading: boolean;
  isSubmitting: boolean;
  error: string | null;
}

const initialState: TicketState = {
  tickets: [],
  selectedTicket: null,
  filters: {},
  isLoading: false,
  isSubmitting: false,
  error: null,
};

const ticketSlice = createSlice({
  name: 'tickets',
  initialState,
  reducers: {
    
    fetchTicketsRequest: (state, action: PayloadAction<FilterTicketParams | undefined>) => {
      state.isLoading = true;
      state.error = null;
      if (action.payload) {
        state.filters = action.payload;
      }
    },
    fetchTicketDetailRequest: (state, _action: PayloadAction<string>) => {
      state.isLoading = true;
      state.error = null;
    },
    createTicketRequest: (
      state,
      _action: PayloadAction<{ payload: CreateTicketPayload; onSuccess?: () => void }>,
    ) => {
      state.isSubmitting = true;
      state.error = null;
    },
    updateStatusRequest: (
      state,
      _action: PayloadAction<{
        id: string;
        status: TicketStatus;
        resolutionNotes?: string;
        onSuccess?: () => void;
      }>,
    ) => {
      state.isSubmitting = true;
      state.error = null;
    },
    assignTicketRequest: (
      state,
      _action: PayloadAction<{
        id: string;
        assignedTo: string;
        onSuccess?: () => void;
      }>,
    ) => {
      state.isSubmitting = true;
      state.error = null;
    },
    deleteTicketRequest: (
      state,
      _action: PayloadAction<{ id: string; onSuccess?: () => void }>,
    ) => {
      state.isSubmitting = true;
      state.error = null;
    },

    
    fetchTicketsSuccess: (state, action: PayloadAction<Ticket[]>) => {
      state.isLoading = false;
      state.tickets = action.payload;
    },
    fetchTicketDetailSuccess: (state, action: PayloadAction<Ticket>) => {
      state.isLoading = false;
      state.selectedTicket = action.payload;
    },
    createTicketSuccess: (state, action: PayloadAction<Ticket>) => {
      state.isSubmitting = false;
      state.tickets.unshift(action.payload);
    },
    updateTicketSuccess: (state, action: PayloadAction<Ticket>) => {
      state.isSubmitting = false;
      state.selectedTicket = action.payload;
      const index = state.tickets.findIndex((t) => t._id === action.payload._id);
      if (index !== -1) {
        state.tickets[index] = action.payload;
      }
    },
    deleteTicketSuccess: (state, action: PayloadAction<string>) => {
      state.isSubmitting = false;
      state.tickets = state.tickets.filter((t) => t._id !== action.payload);
      if (state.selectedTicket?._id === action.payload) {
        state.selectedTicket = null;
      }
    },
    ticketOperationFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.isSubmitting = false;
      state.error = action.payload;
    },
    setFilters: (state, action: PayloadAction<FilterTicketParams>) => {
      state.filters = action.payload;
    },
    clearSelectedTicket: (state) => {
      state.selectedTicket = null;
    },
  },
});

export const {
  fetchTicketsRequest,
  fetchTicketDetailRequest,
  createTicketRequest,
  updateStatusRequest,
  assignTicketRequest,
  deleteTicketRequest,
  fetchTicketsSuccess,
  fetchTicketDetailSuccess,
  createTicketSuccess,
  updateTicketSuccess,
  deleteTicketSuccess,
  ticketOperationFailure,
  setFilters,
  clearSelectedTicket,
} = ticketSlice.actions;

export default ticketSlice.reducer;
