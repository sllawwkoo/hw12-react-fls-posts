import { createSlice } from "@reduxjs/toolkit";
import { fetchPosts, fetchCreatePosts, fetchDeletePosts } from "./postsThunks";

const initialState = {
	postsList: [],
	currentPageNumber: 1,
	postsNumberPerPage: 5,
	totalPagesNumber: 1,
	status: "idle",
	error: null,
};

export const postsSlice = createSlice({
	name: "counter",
	initialState,
	reducers: {
		setCurrentPage: (state, action) => {
			state.currentPageNumber = action.payload;
		},
		setPostsPerPage: (state, action) => {
			state.postsNumberPerPage = action.payload;
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchPosts.pending, (state) => {
				state.status = "loading";
				state.error = null;
			})
			.addCase(fetchPosts.fulfilled, (state, action) => {
				state.status = "success";
				if (action.meta.arg.isMore) {
					state.postsList = [...state.postsList, ...action.payload.items];
				} else state.postsList = action.payload.items;
				const paginationData = action.payload.pagination;
				state.currentPageNumber = paginationData.currentPage;
				state.postsNumberPerPage = paginationData.pageSize;
				state.totalPagesNumber = paginationData.totalPages;
			})
			.addCase(fetchPosts.rejected, (state, action) => {
				state.status = "failed";
				state.error = action.payload;
			})
			.addCase(fetchCreatePosts.pending, (state) => {
				state.status = "loading";
				state.error = null;
			})
			.addCase(fetchCreatePosts.fulfilled, (state, action) => {
				state.status = "success";
				state.postsList.push(action.payload);
			})
			.addCase(fetchCreatePosts.rejected, (state, action) => {
				state.status = "failed";
				state.error = action.payload;
			})
			.addCase(fetchDeletePosts.pending, (state) => {
				state.status = "loading";
				state.error = null;
			})
			.addCase(fetchDeletePosts.fulfilled, (state, action) => {
				state.status = "success";
				if (state.postsList.length === 1 && state.currentPageNumber !== 0) {
					state.currentPageNumber -= 1;
				}
				state.postsList = state.postsList.filter(
					(post) => post.id !== action.payload.id
				);
			})
			.addCase(fetchDeletePosts.rejected, (state, action) => {
				state.status = "failed";
				state.error = action.payload;
			});
	},
});

export const { setCurrentPage, setPostsPerPage } = postsSlice.actions;

export default postsSlice.reducer;
