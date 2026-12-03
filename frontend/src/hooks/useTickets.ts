import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import {
  fetchTicketsRequest,
  fetchTicketDetailRequest,
  createTicketRequest,
  updateStatusRequest,
  assignTicketRequest,
  deleteTicketRequest,
  setFilters,
} from '../store/slices/ticketSlice';
import { TicketStatus } from '../types';
import { CreateTicketPayload, FilterTicketParams } from '../api/ticketApi';

export const useTickets = () => {
  const dispatch = useAppDispatch();
  const { tickets, selectedTicket, filters, isLoading, isSubmitting, error } =
    useAppSelector((state) => state.tickets);

  const loadTickets = useCallback(
    (params?: FilterTicketParams) => {
      dispatch(fetchTicketsRequest(params));
    },
    [dispatch],
  );

  const loadTicketDetail = useCallback(
    (id: string) => {
      dispatch(fetchTicketDetailRequest(id));
    },
    [dispatch],
  );

  const createTicket = useCallback(
    (payload: CreateTicketPayload, onSuccess?: () => void) => {
      dispatch(createTicketRequest({ payload, onSuccess }));
    },
    [dispatch],
  );

  const updateStatus = useCallback(
    (
      id: string,
      status: TicketStatus,
      resolutionNotes?: string,
      onSuccess?: () => void,
    ) => {
      dispatch(updateStatusRequest({ id, status, resolutionNotes, onSuccess }));
    },
    [dispatch],
  );

  const assignTicket = useCallback(
    (id: string, assignedTo: string, onSuccess?: () => void) => {
      dispatch(assignTicketRequest({ id, assignedTo, onSuccess }));
    },
    [dispatch],
  );

  const deleteTicket = useCallback(
    (id: string, onSuccess?: () => void) => {
      dispatch(deleteTicketRequest({ id, onSuccess }));
    },
    [dispatch],
  );

  const updateFilters = useCallback(
    (newFilters: FilterTicketParams) => {
      dispatch(setFilters(newFilters));
      dispatch(fetchTicketsRequest(newFilters));
    },
    [dispatch],
  );

  return {
    tickets,
    selectedTicket,
    filters,
    isLoading,
    isSubmitting,
    error,
    loadTickets,
    loadTicketDetail,
    createTicket,
    updateStatus,
    assignTicket,
    deleteTicket,
    updateFilters,
  };
};

export default useTickets;