import { useDispatch, useSelector } from "react-redux";
import PostsInfiniteList from "./components/PostsInfiniteList/PostsInfiniteList";
import styles from "./PostsInfinitePage.module.scss";
import { useCallback, useEffect, useState } from "react";
import Loader from "@/components/Loader/Loader";
import { fetchPosts } from "@/store/postsThunks";

function PostsInfinitePage() {
	const {
		postsList,
		currentPageNumber,
		postsNumberPerPage,
		totalPagesNumber,
		status,
		error,
	} = useSelector((state) => state.posts);

	const dispatch = useDispatch();
	const [isLoadingMore, setIsLoadingMore] = useState(false);

	useEffect(() => {
		dispatch(
			fetchPosts({
				pageNumber: 1,
				itemsPerPage: postsNumberPerPage,
			})
		);
	}, [dispatch, postsNumberPerPage]);

	// Функція підвантаження наступної сторінки
	const loadMorePosts = useCallback(() => {
		if (
			isLoadingMore ||
			status === "loading" ||
			currentPageNumber >= totalPagesNumber
		)
			return;

		setIsLoadingMore(true);

		dispatch(
			fetchPosts({
				isMore: true, // додає нові пости в масив
				pageNumber: currentPageNumber + 1,
				itemsPerPage: postsNumberPerPage,
			})
		);

		setIsLoadingMore(false);
	}, [
		dispatch,
		currentPageNumber,
		postsNumberPerPage,
		totalPagesNumber,
		isLoadingMore,
		status,
	]);

	// Скрол
	useEffect(() => {
		const handleScroll = () => {
			const distanceFromBottom = 100;
			const scrollTop = document.documentElement.scrollTop;
			const scrollHeight = document.documentElement.scrollHeight;
			const clientHeight = document.documentElement.clientHeight;
			const isBottom =
				scrollTop + clientHeight >= scrollHeight - distanceFromBottom;

			if (isBottom) {
				loadMorePosts();
			}
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, [loadMorePosts]);

	return (
		<div className={styles.container}>
			<h1 className={styles.title}>Пости Infinite Scroll</h1>
			<PostsInfiniteList postsList={postsList} />
			{status === "loading" ? <Loader /> : null}
			{status === "failed" ? <div className={styles.error}>{error}</div> : null}
		</div>
	);
}

export default PostsInfinitePage;
