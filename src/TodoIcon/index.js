import { ReactComponent as CheckSVG } from './check.svg';
import { ReactComponent as DeleteSVG } from './delete.svg';

const iconTypes = {
    "checkbox": (color) => <CheckSVG className='icon-svg' fill={color}/>,
    "delete": (color) => <DeleteSVG className='icon-svg' fill={color}/>,
}

function TodoIcon({ type, color, onClick }) {
    return (
        <span 
            className={`task__${type}`}
            onClick={onClick}
        >
            {iconTypes[type](color)}
        </span>
    );
}

export { TodoIcon };