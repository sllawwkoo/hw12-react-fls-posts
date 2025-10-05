import styles from "./PostsListPagination.module.scss";
import PostsCartPagination from "../PostsCartPagination/PostsCartPagination";

function PostsListPagination({ postsList, currentPageNumber, onDeletePost }) {
	return (
		<>
			{postsList.length ? (
				<div key={currentPageNumber} className={styles.list}>
					{postsList.map((post) => (
						<PostsCartPagination
							key={post.id}
							postsData={post}
							onDeletePost={onDeletePost}
						/>
					))}
				</div>
			) : (
				<div className={styles.emptyList}>Список порожній</div>
			)}
		</>
	);
}

export default PostsListPagination;
