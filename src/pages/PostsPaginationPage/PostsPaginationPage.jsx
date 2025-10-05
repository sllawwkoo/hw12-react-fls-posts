import { useDispatch, useSelector } from "react-redux";
import PaginationBlock from "./components/PaginationBlock/PaginationBlock";
import PostsListPagination from "./components/PostsListPagination/PostsListPagination";
import PostsPerPageSelector from "./components/PostsPerPageSelector/PostsPerPageSelector";
import styles from "./PostsPaginationPage.module.scss";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import frontRoutes from "@/router/frontRoutes";
import { fetchDeletePosts, fetchPosts } from "@/store/postsThunks";
import Loader from "@/components/Loader/Loader";
import { setCurrentPage } from "@/store/postsSlice";

function PostsPaginationPage() {
	const {
		postsList,
		currentPageNumber,
		postsNumberPerPage,
		totalPagesNumber,
		status,
		error,
	} = useSelector((state) => state.posts);

	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(
			fetchPosts({
				pageNumber: currentPageNumber,
				itemsPerPage: postsNumberPerPage,
			})
		);
	}, [dispatch, currentPageNumber, postsNumberPerPage]);

	const onPageChange = (pageNumber) => {
		dispatch(setCurrentPage(pageNumber));
	};

	const navigate = useNavigate();

	const handleDeletePost = (id) => {
			dispatch(fetchDeletePosts(id));
	
			if (postsList.length === 1 && currentPageNumber > 1) {
				const newPage = currentPageNumber - 1;
				dispatch(
					fetchPosts({
						pageNumber: newPage,
						itemsPerPage: postsNumberPerPage,
					})
				);
			} else {
				dispatch(
					fetchPosts({
						pageNumber: currentPageNumber,
						itemsPerPage: postsNumberPerPage,
					})
				);
			}
		};

	return (
		<div className={styles.container}>
			<div className={styles.header}>
				<PostsPerPageSelector />
				<button
					className={styles.button}
					onClick={() => navigate(frontRoutes.pages.postsPagination.add)}
				>
					Додати пост
				</button>
			</div>
			<PostsListPagination
				postsList={postsList}
				currentPageNumber={currentPageNumber}
				onDeletePost={handleDeletePost}
			/>

			{status === "loading" ? <Loader /> : null}
			{status === "failed" ? <div className={styles.error}>{error}</div> : null}

			<PaginationBlock
				currentPageNumber={currentPageNumber}
				totalPagesNumber={totalPagesNumber}
				onPageChange={onPageChange}
				status={status}
			/>
		</div>
	);
}

export default PostsPaginationPage;
