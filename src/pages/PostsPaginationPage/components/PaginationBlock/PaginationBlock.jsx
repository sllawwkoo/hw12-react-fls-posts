import styles from "./PaginationBlock.module.scss";

function PaginationBlock({
	currentPageNumber,
	totalPagesNumber,
	onPageChange,
	status
}) {
	return (
		<div className={styles.wrapper}>
			{totalPagesNumber > 1 ? (
				<button
					disabled={currentPageNumber === 1 || status === "loading"}
					onClick={() => onPageChange(currentPageNumber - 1)}
					className={`${styles.button} 	${
						currentPageNumber === 1 && styles.disabled
					}`}
				>
					Попередня
				</button>
			) : null}
			<div className={styles.pagination}>
				{totalPagesNumber > 0 && Array.from({ length: totalPagesNumber }).map((_, index) => (
					<button
						key={index}
						disabled={status === "loading"}
						onClick={() => onPageChange(index + 1)}
						className={`${styles.buttonPagination}
						${index + 1 === currentPageNumber && styles.active}
						`}
					>
						{index + 1}
					</button>
				))}
			</div>
			{totalPagesNumber > 1 ? (
				<button
					disabled={currentPageNumber === totalPagesNumber || status === "loading"}
					onClick={() => onPageChange(currentPageNumber + 1)}
					className={`${styles.button}
            ${currentPageNumber === totalPagesNumber && styles.disabled}
          `}
				>
					Наступна
				</button>
			) : null}
		</div>
	);
}

export default PaginationBlock;
