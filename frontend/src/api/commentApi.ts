import axiosClient from './axiosClient';
import { TicketComment } from '../types';

export interface CreateCommentPayload {
  comment: string;
  isInternalNote?: boolean;
}

export const commentApi = {
  getComments: (ticketId: string): Promise<TicketComment[]> => {
    return axiosClient.get(`/tickets/${ticketId}/comments`);
  },
  addComment: (
    ticketId: string,
    payload: CreateCommentPayload,
  ): Promise<TicketComment> => {
    return axiosClient.post(`/tickets/${ticketId}/comments`, payload);
  },
  deleteComment: (
    ticketId: string,
    commentId: string,
  ): Promise<{ message: string }> => {
    return axiosClient.delete(`/tickets/${ticketId}/comments/${commentId}`);
  },
};
