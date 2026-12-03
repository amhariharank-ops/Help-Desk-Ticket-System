import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TicketComment } from '../../types';
import { CreateCommentPayload } from '../../api/commentApi';

interface CommentState {
  comments: TicketComment[];
  isLoading: boolean;
  isSubmitting: boolean;
  error: string | null;
}

const initialState: CommentState = {
  comments: [],
  isLoading: false,
  isSubmitting: false,
  error: null,
};

const commentSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {
    
    fetchCommentsRequest: (state, _action: PayloadAction<string>) => {
      state.isLoading = true;
      state.error = null;
    },
    addCommentRequest: (
      state,
      _action: PayloadAction<{
        ticketId: string;
        payload: CreateCommentPayload;
        onSuccess?: () => void;
      }>,
    ) => {
      state.isSubmitting = true;
      state.error = null;
    },
    deleteCommentRequest: (
      state,
      _action: PayloadAction<{
        ticketId: string;
        commentId: string;
        onSuccess?: () => void;
      }>,
    ) => {
      state.isSubmitting = true;
      state.error = null;
    },

    
    fetchCommentsSuccess: (state, action: PayloadAction<TicketComment[]>) => {
      state.isLoading = false;
      state.comments = action.payload;
    },
    addCommentSuccess: (state, action: PayloadAction<TicketComment>) => {
      state.isSubmitting = false;
      state.comments.push(action.payload);
    },
    deleteCommentSuccess: (state, action: PayloadAction<string>) => {
      state.isSubmitting = false;
      state.comments = state.comments.filter((c) => c._id !== action.payload);
    },
    commentOperationFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.isSubmitting = false;
      state.error = action.payload;
    },
    clearComments: (state) => {
      state.comments = [];
    },
  },
});

export const {
  fetchCommentsRequest,
  addCommentRequest,
  deleteCommentRequest,
  fetchCommentsSuccess,
  addCommentSuccess,
  deleteCommentSuccess,
  commentOperationFailure,
  clearComments,
} = commentSlice.actions;

export default commentSlice.reducer;
