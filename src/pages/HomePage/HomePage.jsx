import { useNavigate } from "react-router";
import styles from "./HomePage.module.scss";
import frontRoutes from "@/router/frontRoutes";

function HomePage() {
	const navigate = useNavigate();

	return (
		<div className={styles.container}>
			<h1 className={styles.title}>Домашня робота №12</h1>
			<div className={styles.description}>
				<p className={styles.text}>
					Тут ви можете переглянути приклади реалізації списку постів: <br />{" "}
					класичну
					<b> Пагінацію</b> або сучасний <b>Infinite Scroll</b>. <br />
					Використано <b>Redux Toolkit</b>. <br />
					Оберіть варіант і подивіться, як працює завантаження контенту.
				</p>
				<div className={styles.buttons}>
					<button
						className={styles.button}
						onClick={() => navigate(frontRoutes.navigate.postsPagination)}
					>
						Пости 'Pagination'
					</button>
					<button
						className={styles.button}
						onClick={() => navigate(frontRoutes.navigate.postsInfinite)}
					>
						Пости 'Infinite'
					</button>
				</div>
			</div>
		</div>
	);
}

export default HomePage;
