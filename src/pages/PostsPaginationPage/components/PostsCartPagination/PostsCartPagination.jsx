import styles from "./PostsCartPagination.module.scss";

function PostsCartPagination({ postsData, onDeletePost }) {
	return (
		<div className={styles.wrapper}>
			<h3 className={styles.title}>{postsData.title}</h3>
			<p className={styles.text}>{postsData.body}</p>
			<div className={styles.info}>
				<div className={styles.reactions}>
					<span className={styles.like}>👍 {postsData.likesNumber}</span>
					<span className={styles.dislike}>👎 {postsData.dislikesNumber}</span>
				</div>
				<div className={styles.author}>
					Автор: <span>{postsData.authorId}</span>
				</div>
			</div>
			<div className={styles.buttonContainer}>
				<button
					className={styles.button}
					onClick={() => onDeletePost(postsData.id)}
				>
					Видалити
				</button>
			</div>
		</div>
	);
}

export default PostsCartPagination;
