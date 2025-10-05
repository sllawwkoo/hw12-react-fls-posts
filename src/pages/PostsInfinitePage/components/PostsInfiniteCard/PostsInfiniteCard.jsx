import styles from "./PostsInfiniteCard.module.scss";

function PostsInfiniteCard({ postsData }) {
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
		</div>
	);
}

export default PostsInfiniteCard;
