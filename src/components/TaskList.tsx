import "./TaskList.css";
type Task = {
  id: number;
  title: string;
  priority: string;
  status: string;
};

const tasks: Task[] = [
  {
    id: 1,
    title: "Complete React coursework",
    priority: "High",
    status: "In Progress",
  },
  {
    id: 2,
    title: "Study TypeScript basics",
    priority: "Medium",
    status: "Pending",
  },
  {
    id: 3,
    title: "Prepare project documentation",
    priority: "High",
    status: "Pending",
  },
];

function TaskList() {
  return (
    <div className="task-list">
      <h2>Recent Tasks</h2>

      {tasks.map((task) => (
        <div className="task-item" key={task.id}>
          <div>
            <h3>{task.title}</h3>
            <p>Priority: {task.priority}</p>
          </div>

          <span className="task-status">
            {task.status}
          </span>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
