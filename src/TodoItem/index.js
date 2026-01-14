import { CompleteIcon } from '../TodoIcon/CompleteIcon';
import { DeleteIcon } from '../TodoIcon/DeleteIcon';

function TodoItem(props){
  return (
    <li className="task">
      {/* <input 
        className="task__checkbox" 
        type="checkbox"
        onClick={props.onComplete}
      /> */}
      <CompleteIcon 
        completed = {props.completed}
        onComplete = {props.onComplete}
      />
      <label className="task__content">
        <span className="task__title">{props.text}</span>
      </label>
      {/* <button 
        className="task__delete" 
        type="button"
        onClick={props.onDelete}
      >
        <svg className="icon icon--trash" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 3h6l1 2h4v2H4V5h4l1-2Zm1 7h2v8h-2v-8Zm4 0h2v8h-2v-8Z"/>
        </svg>
      </button> */}
      <DeleteIcon 
        onDelete = {props.onDelete}
      />
    </li>
  );
}

export { TodoItem };