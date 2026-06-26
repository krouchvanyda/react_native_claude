import {createSlice} from '@reduxjs/toolkit';

// User-added post comments, kept in local Redux state keyed by postId. DummyJSON
// accepts POST /comments/add but doesn't persist it server-side, so we hold the
// added comments here so they survive navigating away and back. In-memory only —
// intentionally resets on app restart (per project constraints).

const initialState = {
  // byPost: { [postId]: [{ id, body, likes, user }] }
  byPost: {},
};

const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {
    addComment(state, action) {
      const {postId, comment} = action.payload;
      if (!state.byPost[postId]) {
        state.byPost[postId] = [];
      }
      // Newest first.
      state.byPost[postId].unshift(comment);
    },
  },
});

export const {addComment} = commentsSlice.actions;

// Returns the added comments for a post (stable empty array when none).
const EMPTY = [];
export const selectAddedComments = postId => state =>
  state.comments.byPost[postId] || EMPTY;

export default commentsSlice.reducer;
