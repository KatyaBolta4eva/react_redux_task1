import { WIN_PATTERNS } from '../../GameConstants';
import { useSelector, useDispatch } from 'react-redux';
import { selectCurrentPlayer, selectField, selectIsGameEnded } from '../../selectors';
import {
	setCurrentPlayer,
	SET_IS_DRAW,
	SET_IS_GAME_ENDED,
	setNewField,
} from '../../actions';
import styles from './FieldLayout.module.css';

function FieldLayout() {
	const dispatch = useDispatch();

	const currentPlayer = useSelector(selectCurrentPlayer);
	const isGameEnded = useSelector(selectIsGameEnded);
	const field = useSelector(selectField);

	const onClick = (item, index) => {
		if (item !== '' || isGameEnded) return;

		const newField = [...field];
		newField[index] = currentPlayer;

		dispatch(setNewField(newField));

		const hasWinner = WIN_PATTERNS.some((indexes) => {
			const valid = newField[indexes[0]];
			if (!valid) return false;

			return indexes.every((idx) => newField[idx] === valid);
		});

		if (hasWinner) {
			dispatch(SET_IS_GAME_ENDED);
			return;
		}

		const hasNoEmptyStrings = newField.every((el) => el !== '');

		if (hasNoEmptyStrings) {
			dispatch(SET_IS_DRAW);
			return;
		}
		const newCurrentPlayer = currentPlayer === 'X' ? 'O' : 'X';
		dispatch(setCurrentPlayer(newCurrentPlayer));
	};

	return (
		<div className={styles.grid}>
			{field.map((item, index) => (
				<button
					key={index}
					className={styles.cell}
					onClick={() => onClick(item, index)}
				>
					{item}
				</button>
			))}
		</div>
	);
}

export default FieldLayout;
