import { call, put, takeLatest } from 'redux-saga/effects';
import { PayloadAction } from '@reduxjs/toolkit';
import {
  fetchCommentsRequest,
  addCommentRequest,
  deleteCommentRequest,
  fetchCommentsSuccess,
  addCommentSuccess,
  deleteCommentSuccess,
  commentOperationFailure,
} from '../slices/commentSlice';
import { showSnackbar } from '../slices/uiSlice';
import { commentApi, CreateCommentPayload } from '../../api/commentApi';
import { TicketComment } from '../../types';

function* handleFetchComments(action: PayloadAction<string>): Generator<any, void, any> {
  try {
    const comments: TicketComment[] = yield call(commentApi.getComments, action.payload);
    yield put(fetchCommentsSuccess(comments));
  } catch (error: any) {
    yield put(commentOperationFailure(error.message));
  }
}

function* handleAddComment(
  action: PayloadAction<{
    ticketId: string;
    payload: CreateCommentPayload;
    onSuccess?: () => void;
  }>,
): Generator<any, void, any> {
  try {
    const comment: TicketComment = yield call(
      commentApi.addComment,
      action.payload.ticketId,
      action.payload.payload,
    );
    yield put(addCommentSuccess(comment));
    yield put(showSnackbar({ message: 'Comment added successfully', severity: 'success' }));
    if (action.payload.onSuccess) {
      action.payload.onSuccess();
    }
  } catch (error: any) {
    yield put(commentOperationFailure(error.message));
    yield put(showSnackbar({ message: error.message, severity: 'error' }));
  }
}

function* handleDeleteComment(
  action: PayloadAction<{
    ticketId: string;
    commentId: string;
    onSuccess?: () => void;
  }>,
): Generator<any, void, any> {
  try {
    yield call(commentApi.deleteComment, action.payload.ticketId, action.payload.commentId);
    yield put(deleteCommentSuccess(action.payload.commentId));
    yield put(showSnackbar({ message: 'Comment deleted', severity: 'success' }));
    if (action.payload.onSuccess) {
      action.payload.onSuccess();
    }
  } catch (error: any) {
    yield put(commentOperationFailure(error.message));
    yield put(showSnackbar({ message: error.message, severity: 'error' }));
  }
}

export function* commentSaga() {
  yield takeLatest(fetchCommentsRequest.type, handleFetchComments);
  yield takeLatest(addCommentRequest.type, handleAddComment);
  yield takeLatest(deleteCommentRequest.type, handleDeleteComment);
}
