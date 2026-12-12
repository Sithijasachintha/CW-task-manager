import { useTaskStore } from "../store/useTaskStore";
import "./PersistenceNotice.css";

function PersistenceNotice() {
  const status = useTaskStore((state) => state.status);
  const savedLocally = useTaskStore((state) => state.savedLocally);

  if (status !== "ready") return null;

  const message = savedLocally
    ? "You are viewing tasks saved in this browser. They are not written back to the JSON file. Clearing site data, or using another browser, brings back the original list."
    : "Changes you make are saved in this browser only. Refreshing keeps them, but they are not written back to the JSON file. Clearing site data restores the original list.";

  return <p className="persistence-notice">{message}</p>;
}

export default PersistenceNotice;
