import { useDispatch, useSelector } from "react-redux";
import { setPostsPerPage, setCurrentPage } from "@/store/postsSlice";
import styles from "./PostsPerPageSelector.module.scss";

function PostsPerPageSelector() {
	const dispatch = useDispatch();
	const postsNumberPerPage = useSelector(
		(state) => state.posts.postsNumberPerPage
	);

	const amounts = [5, 10, 15, 20];

	const handleChange = (e) => {
		const newAmount = parseInt(e.target.value);
		dispatch(setPostsPerPage(newAmount));
		dispatch(setCurrentPage(1)); // повертаємось на першу сторінку
	};

	return (
		<div className={styles.wrapper}>
			<label htmlFor="postsPerPage">Постів на сторінці:</label>
			<select
				id="postsPerPage"
				className={styles.select}
				value={postsNumberPerPage}
				onChange={handleChange}
			>
				{amounts.map((num) => (
					<option
						key={num}
						value={num}
					>
						{num}
					</option>
				))}
			</select>
		</div>
	);
}

export default PostsPerPageSelector;
