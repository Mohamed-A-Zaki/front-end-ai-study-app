import { useMemo, useState } from "react";
import { Link } from "react-router";
import {
  IconArrowUpRight,
  IconChecklist,
  IconListCheck,
} from "@tabler/icons-react";
import { cx } from "../../../shared/lib/cx";
import type { Task } from "../../tasks/types";
import {
  filterTasks,
  taskSortOptions,
  taskStatusOptions,
  type TaskSort,
  type TaskStatusFilter,
} from "../admin-data";
import { AdminTableToolbar } from "./AdminTableToolbar";

type TaskTableProps = {
  tasks: Task[];
  onToggle: (id: string) => void;
};

export function TaskTable({ tasks, onToggle }: TaskTableProps) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<TaskStatusFilter>("all");
  const [sort, setSort] = useState<TaskSort>("title-asc");

  const filteredTasks = useMemo(
    () => filterTasks(tasks, { query, status, sort }),
    [tasks, query, status, sort],
  );

  const isFiltered = query.trim() !== "" || status !== "all" || sort !== "title-asc";

  const resetFilters = () => {
    setQuery("");
    setStatus("all");
    setSort("title-asc");
  };

  return (
    <section id="tasks" className="ds-panel scroll-mt-4 overflow-hidden">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink bg-surface-muted px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <IconListCheck size={18} stroke={2.2} />
          <h2 className="text-sm font-black uppercase tracking-[0.16em]">
            Tasks
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/tasks"
            className="hidden items-center gap-1 text-[10px] font-black uppercase tracking-[0.14em] underline underline-offset-2 sm:inline-flex"
          >
            Open Tasks app
            <IconArrowUpRight size={13} stroke={2.4} />
          </Link>
          <span className="ds-chip">
            {filteredTasks.length} of {tasks.length}
          </span>
        </div>
      </header>

      <div className="flex flex-col gap-4 p-4 sm:p-5">
        <AdminTableToolbar
          searchLabel="Search tasks"
          searchPlaceholder="Filter by task title..."
          query={query}
          onQueryChange={setQuery}
          filterLabel="Status"
          filterValue={status}
          filterOptions={taskStatusOptions}
          onFilterChange={(value) => setStatus(value as TaskStatusFilter)}
          sortValue={sort}
          sortOptions={taskSortOptions}
          onSortChange={(value) => setSort(value as TaskSort)}
          resultCount={filteredTasks.length}
          totalCount={tasks.length}
          isFiltered={isFiltered}
          onClear={resetFilters}
        />

        {filteredTasks.length === 0 ? (
          <EmptyState hasTasks={tasks.length > 0} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ink text-[10px] font-black uppercase tracking-[0.16em] text-muted">
                  <th className="px-3 py-3">Task</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-3 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-line">
                {filteredTasks.map((task) => (
                  <tr key={task.id} className="align-middle hover:bg-surface-muted">
                    <td className="px-3 py-3">
                      <p className="text-sm font-bold">{task.title}</p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted">
                        {task.id}
                      </p>
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={cx(
                          "ds-chip",
                          task.done && "bg-ink text-paper",
                        )}
                      >
                        {task.done ? "Completed" : "Active"}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onToggle(task.id)}
                        aria-label={`${task.done ? "Reopen" : "Complete"} "${task.title}"`}
                        className="ds-press border-2 border-ink bg-paper px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.12em] shadow-brutal-sm hover:bg-ink hover:text-paper"
                      >
                        {task.done ? "Reopen" : "Complete"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

function EmptyState({ hasTasks }: { hasTasks: boolean }) {
  return (
    <div className="rounded-brutal border-2 border-dashed border-ink/30 px-6 py-12 text-center">
      <div className="ds-icon-box mx-auto mb-4 h-12 w-12">
        <IconChecklist size={22} stroke={2.2} />
      </div>
      <p className="text-sm font-bold">
        {hasTasks ? "No tasks match these filters." : "No tasks yet."}
      </p>
      <p className="mt-1 text-xs text-muted">
        {hasTasks ? (
          "Adjust the search or reset the filters to see more tasks."
        ) : (
          <>
            Add tasks in the{" "}
            <Link to="/tasks" className="font-bold underline underline-offset-2">
              Tasks app
            </Link>{" "}
            or load sample data above.
          </>
        )}
      </p>
    </div>
  );
}
