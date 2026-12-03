import { call, put, takeLatest } from 'redux-saga/effects';
import { PayloadAction } from '@reduxjs/toolkit';
import {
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
} from '../slices/ticketSlice';
import { showSnackbar } from '../slices/uiSlice';
import { ticketApi, CreateTicketPayload, FilterTicketParams } from '../../api/ticketApi';
import { Ticket, TicketStatus } from '../../types';

function* handleFetchTickets(action: PayloadAction<FilterTicketParams | undefined>): Generator<any, void, any> {
  try {
    const tickets: Ticket[] = yield call(ticketApi.getTickets, action.payload);
    yield put(fetchTicketsSuccess(tickets));
  } catch (error: any) {
    yield put(ticketOperationFailure(error.message));
    yield put(showSnackbar({ message: `Failed to load tickets: ${error.message}`, severity: 'error' }));
  }
}

function* handleFetchTicketDetail(action: PayloadAction<string>): Generator<any, void, any> {
  try {
    const ticket: Ticket = yield call(ticketApi.getTicketById, action.payload);
    yield put(fetchTicketDetailSuccess(ticket));
  } catch (error: any) {
    yield put(ticketOperationFailure(error.message));
    yield put(showSnackbar({ message: `Failed to load ticket: ${error.message}`, severity: 'error' }));
  }
}

function* handleCreateTicket(
  action: PayloadAction<{ payload: CreateTicketPayload; onSuccess?: () => void }>,
): Generator<any, void, any> {
  try {
    const newTicket: Ticket = yield call(ticketApi.createTicket, action.payload.payload);
    yield put(createTicketSuccess(newTicket));
    yield put(showSnackbar({ message: `Ticket ${newTicket.ticketNumber} created successfully!`, severity: 'success' }));
    if (action.payload.onSuccess) {
      action.payload.onSuccess();
    }
  } catch (error: any) {
    yield put(ticketOperationFailure(error.message));
    yield put(showSnackbar({ message: error.message, severity: 'error' }));
  }
}

function* handleUpdateStatus(
  action: PayloadAction<{
    id: string;
    status: TicketStatus;
    resolutionNotes?: string;
    onSuccess?: () => void;
  }>,
): Generator<any, void, any> {
  try {
    const updated: Ticket = yield call(
      ticketApi.updateStatus,
      action.payload.id,
      action.payload.status,
      action.payload.resolutionNotes,
    );
    yield put(updateTicketSuccess(updated));
    yield put(showSnackbar({ message: `Ticket status updated to ${action.payload.status}!`, severity: 'success' }));
    if (action.payload.onSuccess) {
      action.payload.onSuccess();
    }
  } catch (error: any) {
    yield put(ticketOperationFailure(error.message));
    yield put(showSnackbar({ message: error.message, severity: 'error' }));
  }
}

function* handleAssignTicket(
  action: PayloadAction<{
    id: string;
    assignedTo: string;
    onSuccess?: () => void;
  }>,
): Generator<any, void, any> {
  try {
    const updated: Ticket = yield call(
      ticketApi.assignTicket,
      action.payload.id,
      action.payload.assignedTo,
    );
    yield put(updateTicketSuccess(updated));
    yield put(showSnackbar({ message: 'Ticket assigned successfully!', severity: 'success' }));
    if (action.payload.onSuccess) {
      action.payload.onSuccess();
    }
  } catch (error: any) {
    yield put(ticketOperationFailure(error.message));
    yield put(showSnackbar({ message: error.message, severity: 'error' }));
  }
}

function* handleDeleteTicket(
  action: PayloadAction<{ id: string; onSuccess?: () => void }>,
): Generator<any, void, any> {
  try {
    yield call(ticketApi.deleteTicket, action.payload.id);
    yield put(deleteTicketSuccess(action.payload.id));
    yield put(showSnackbar({ message: 'Ticket deleted successfully!', severity: 'success' }));
    if (action.payload.onSuccess) {
      action.payload.onSuccess();
    }
  } catch (error: any) {
    yield put(ticketOperationFailure(error.message));
    yield put(showSnackbar({ message: error.message, severity: 'error' }));
  }
}

export function* ticketSaga() {
  yield takeLatest(fetchTicketsRequest.type, handleFetchTickets);
  yield takeLatest(fetchTicketDetailRequest.type, handleFetchTicketDetail);
  yield takeLatest(createTicketRequest.type, handleCreateTicket);
  yield takeLatest(updateStatusRequest.type, handleUpdateStatus);
  yield takeLatest(assignTicketRequest.type, handleAssignTicket);
  yield takeLatest(deleteTicketRequest.type, handleDeleteTicket);
}
