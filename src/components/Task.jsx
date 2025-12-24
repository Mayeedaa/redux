import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../redux/todoSlice";
import { useState } from "react";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [edit, setEdit] = useState(false);
  const [text, setText] = useState(task.description);

  return (
    <div className="flex justify-between items-center bg-gray-100 p-2 rounded">
      {edit ? (
        <input
          className="border p-1 rounded"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      ) : (
        <span className={task.isDone ? "line-through" : ""}>
          {task.description}
        </span>
      )}

      <div className="flex gap-2">
        <button
          onClick={() => dispatch(toggleTask(task.id))}
          className="text-sm bg-green-500 text-white px-2 rounded"
        >
          {task.isDone ? "Undo" : "Done"}
        </button>

        {edit ? (
          <button
            onClick={() => {
              dispatch(editTask({ id: task.id, description: text }));
              setEdit(false);
            }}
            className="text-sm bg-blue-500 text-white px-2 rounded"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setEdit(true)}
            className="text-sm bg-yellow-500 text-white px-2 rounded"
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
};

export default Task;
