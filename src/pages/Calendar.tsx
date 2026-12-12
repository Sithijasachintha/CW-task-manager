import { useState } from "react";
import PageHeader from "../components/PageHeader";
import TaskDataGate from "../components/TaskDataGate";
import TaskList from "../components/TaskList";
import { usePageTitle } from "../hooks/usePageTitle";
import { useTaskStore } from "../store/useTaskStore";
import {
  buildMonthCells,
  currentMonth,
  formatDisplayDate,
  monthLabel,
  shiftMonth,
  todayISO,
  toISODate,
  type CalendarCell,
  type MonthCursor,
} from "../utils/dates";
import "./Calendar.css";

const WEEKDAYS = [
  { short: "Mon", long: "Monday" },
  { short: "Tue", long: "Tuesday" },
  { short: "Wed", long: "Wednesday" },
  { short: "Thu", long: "Thursday" },
  { short: "Fri", long: "Friday" },
  { short: "Sat", long: "Saturday" },
  { short: "Sun", long: "Sunday" },
];

function chunkWeeks(cells: CalendarCell[]): CalendarCell[][] {
  const weeks: CalendarCell[][] = [];
  for (let index = 0; index < cells.length; index += 7) {
    weeks.push(cells.slice(index, index + 7));
  }
  return weeks;
}

function CalendarPage() {
  usePageTitle("Calendar");
  const tasks = useTaskStore((state) => state.tasks);
  const today = todayISO();
  const [cursor, setCursor] = useState<MonthCursor>(() => currentMonth());
  const [selected, setSelected] = useState(() => todayISO());

  const cells = buildMonthCells(cursor.year, cursor.month);
  const weeks = chunkWeeks(cells);
  const selectedTasks = tasks.filter((task) => task.dueDate === selected);

  function showMonth(next: MonthCursor) {
    setCursor(next);
    setSelected(toISODate(next.year, next.month, 1));
  }

  return (
    <TaskDataGate>
      <PageHeader title="Calendar" subtitle="Tasks arranged by the day they are due." />

      <div className="calendar-toolbar">
        <button type="button" className="ghost-btn" onClick={() => showMonth(shiftMonth(cursor, -1))}>
          Previous
        </button>
        <h2>{monthLabel(cursor.year, cursor.month)}</h2>
        <button type="button" className="ghost-btn" onClick={() => showMonth(shiftMonth(cursor, 1))}>
          Next
        </button>
      </div>

      <table className="calendar-grid">
        <caption className="visually-hidden">{monthLabel(cursor.year, cursor.month)}</caption>
        <thead>
          <tr>
            {WEEKDAYS.map((day) => (
              <th key={day.long} scope="col">
                <span aria-hidden="true">{day.short}</span>
                <span className="visually-hidden">{day.long}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, weekIndex) => (
            <tr key={`week-${weekIndex}`}>
              {week.map((cell, cellIndex) => {
                if (!cell) return <td key={`empty-${weekIndex}-${cellIndex}`} />;
                const count = tasks.filter((task) => task.dueDate === cell.iso).length;
                const className = [
                  "day-button",
                  count > 0 ? "has-tasks" : "",
                  cell.iso === today ? "is-today" : "",
                ]
                  .filter(Boolean)
                  .join(" ");
                return (
                  <td key={cell.iso}>
                    <button
                      type="button"
                      className={className}
                      aria-pressed={cell.iso === selected}
                      aria-current={cell.iso === today ? "date" : undefined}
                      aria-label={`${formatDisplayDate(cell.iso)}, ${count} ${count === 1 ? "task" : "tasks"}`}
                      onClick={() => setSelected(cell.iso)}
                    >
                      <span>{cell.day}</span>
                      {count > 0 && (
                        <span className="day-count" aria-hidden="true">
                          {count}
                        </span>
                      )}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <TaskList
        tasks={selectedTasks}
        heading={`Tasks due ${formatDisplayDate(selected)}`}
        emptyTitle="Nothing due"
        emptyMessage="No tasks are due on this day."
      />
    </TaskDataGate>
  );
}

export default CalendarPage;
