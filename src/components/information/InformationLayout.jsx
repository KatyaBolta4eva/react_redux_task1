import { useSelector } from 'react-redux';
import { selectCurrentPlayer, selectIsGameEnded, selectIsDraw } from '../../selectors';
import styles from './InformationLayout.module.css';

function InformationLayout() {
	const currentPlayer = useSelector(selectCurrentPlayer);
	const isGameEnded = useSelector(selectIsGameEnded);
	const isDraw = useSelector(selectIsDraw);

	const getStatusMessage = () => {
		if (isDraw) return 'Ничья';

		if (isGameEnded) {
			return `Победа: ${currentPlayer}`;
		}
		return `Ходит: ${currentPlayer}`;
	};

	return (
		<div className={styles.infoContainer}>
			<h2 className={styles.infoTitle}>Статус игры</h2>
			<div className={styles.infoMessage}>{getStatusMessage()}</div>
		</div>
	);
}

export default InformationLayout;
