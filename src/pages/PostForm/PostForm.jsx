import { useId, useState } from "react";
import styles from "./PostForm.module.scss";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import frontRoutes from "@/router/frontRoutes";
import { fetchCreatePosts, fetchPosts } from "@/store/postsThunks";
import { setCurrentPage } from "@/store/postsSlice";

function PostForm() {
	const [value, setValue] = useState({
		title: "",
		body: "",
		authorId: "",
	});

	const { currentPageNumber } = useSelector((state) => state.posts);

	const dispatch = useDispatch();
	const navigate = useNavigate();
	const myId1 = useId();
	const myId2 = useId();
	const myId3 = useId();

	function handleClickChange(e) {
		const { name, value } = e.target;
		setValue((prev) => ({
			...prev,
			[name]: value,
		}));
	}

	const isDisabled =
		!value.title.trim() || !value.body.trim() || !value.authorId.trim();

	function handleClickCreatePost(e) {
		e.preventDefault();
		const newPost = {
			title: value.title.trim(),
			body: value.body.trim(),
			authorId: value.authorId.trim(),
			likesNumber: 0,
			dislikesNumber: 0,
			createdAt: new Date().toISOString(),
		};

		dispatch(fetchCreatePosts(newPost));
		if (currentPageNumber > 1) dispatch(setCurrentPage(1));

		setValue((prevValue) => ({
			...prevValue,
			title: "",
			body: "",
			authorId: "",
		}));

		navigate(frontRoutes.navigate.postsPagination);
	}

	return (
		<div className={styles.container}>
			<h1 className={styles.title}>Додати новий пост</h1>
			<form
				onSubmit={handleClickCreatePost}
				className={styles.form}
			>
				<div className={styles.inputsBlock}>
					<div className={styles.inputLine}>
						<label htmlFor={myId1}>Заголовок*</label>
						<input
							id={myId1}
							type="text"
							name="title"
							placeholder="Введіть заголовок посту..."
							value={value.title}
							onChange={handleClickChange}
						/>
					</div>
					<div className={styles.inputLine}>
						<label htmlFor={myId2}>Текст поста*</label>
						<textarea
							id={myId2}
							type="text"
							name="body"
							placeholder="Введіть текст поста..."
							value={value.body}
							onChange={handleClickChange}
						/>
					</div>
					<div className={styles.inputLine}>
						<label htmlFor={myId3}>ID Автора*</label>
						<input
							id={myId3}
							type="text"
							name="authorId"
							placeholder="Введіть ID автора..."
							value={value.authorId}
							onChange={handleClickChange}
						/>
					</div>
				</div>
				<div className={styles.buttonsBlock}>
					<button
						type="submit"
						className={`${styles.button} ${isDisabled ? styles.disabled : ""}`}
						disabled={isDisabled}
					>
						Додати пост
					</button>
					<button
						type="button"
						className={styles.button}
						onClick={() => navigate(frontRoutes.navigate.postsPagination)}
					>
						Відмінити
					</button>
				</div>
			</form>
		</div>
	);
}

export default PostForm;
