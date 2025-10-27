import { useDispatch } from 'react-redux';
import { RESTART_GAME } from '../../actions/restartGame';
import styles from './ResetButton.module.css';

function ResetButton() {
	const dispatch = useDispatch();

	const startOverButtonClick = () => {
		dispatch(RESTART_GAME);
	};

	return (
		<div className={styles.resetContainer}>
			<button className={styles.resetButton} onClick={startOverButtonClick}>
				Начать заново
			</button>
		</div>
	);
}

export default ResetButton;
