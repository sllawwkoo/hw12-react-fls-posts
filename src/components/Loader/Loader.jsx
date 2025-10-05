import { ThreeDot } from "react-loading-indicators";
import styles from "./Loader.module.scss";

function Loader() {
	return (
		<div className={styles.loader}>
			<ThreeDot
				variant="pulsate"
				size="medium"
				color="#6a391b"
			/>
		</div>
	);
}

export default Loader;
