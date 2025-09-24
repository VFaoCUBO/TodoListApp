import { Task } from "../App";

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: number) => void;
}

const TaskList = ({ tasks, onToggle }: TaskListProps) => {
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {tasks.map((task) => (
        <li
          key={task.id}
          onClick={() => onToggle(task.id)}
          style={{
            cursor: "pointer",
            padding: "8px",
            margin: "5px 0",
            border: "1px solid #ddd",
            borderRadius: "4px",
            textDecoration: task.completed ? "line-through" : "none",
            backgroundColor: task.completed ? "#d3ffd3" : "#fff",
          }}
        >
          {task.title}
        </li>
      ))}
    </ul>
  );
};

export default TaskList;
