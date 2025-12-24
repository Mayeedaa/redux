import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";
import { setFilter } from "../redux/todoSlice";

const ListTask = () => {
  const { tasks, filter } = useSelector(state => state.todos);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter(task => {
    if (filter === "done") return task.isDone;
    if (filter === "notDone") return !task.isDone;
    return true;
  });

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <button onClick={() => dispatch(setFilter("all"))} className="btn">
          All
        </button>
        <button onClick={() => dispatch(setFilter("done"))} className="btn">
          Done
        </button>
        <button onClick={() => dispatch(setFilter("notDone"))} className="btn">
          Not Done
        </button>
      </div>

      {filteredTasks.map(task => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
};

export default ListTask;
