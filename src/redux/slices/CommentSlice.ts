import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Comment {
  id?: number;
  name: string;
  email: string;
  body: string;
}

interface InitialState {
  comments: Comment[];
  favorites: Comment[]
}

const initialState: InitialState = {
  comments: [],
  favorites: []
};


export const commentSlice = createSlice({
  name: "comments",
  initialState,
  reducers: {
    saveComments: (state, action: PayloadAction<Comment[]>) => {
      state.comments = action.payload;
    },
    addComment: (state, action: PayloadAction<Comment>) => {
      state.comments = [...state.comments, action.payload];
    },
    commentToEdit: ( state, action: PayloadAction<Comment>) => {
        state.comments = state.comments.map((comment) => comment.id === action.payload.id ? action.payload : comment)
    },
     addFavoriteComment: (state, action: PayloadAction<Comment[]>) => {
      state.favorites = action.payload;
    },
  },
});

export const { saveComments, addComment, commentToEdit, addFavoriteComment} = commentSlice.actions;

export default commentSlice.reducer;