import styles from "./PostsInfiniteList.module.scss";
import PostsInfiniteCard from "../PostsInfiniteCard/PostsInfiniteCard";

function PostsInfiniteList({ postsList }) {
	return (
		<>
			{postsList.length ? (
				<div
					className={styles.list}
				>
					{postsList.map((post) => (
						<PostsInfiniteCard
							key={post.id}
							postsData={post}

						/>
					))}
				</div>
			) : (
				<div className={styles.emptyList}>Список порожній</div>
			)}
		</>
	);
}

export default PostsInfiniteList;