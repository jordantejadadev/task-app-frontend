import { useNavigate } from "react-router";
import { useEffect, useMemo, useState } from "react";
import type { TaskStatus } from "../types/task";

import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { useAuth } from "../context/AuthContext";
import useTasks from "../hooks/useTasks";
import TaskFormReducer from "../components/TaskFormReducer";
import LayoutEffectExample from "../components/LayoutEffectExample";

function DashboardPage() {
  const [filter, setFilter] = useState<"ALL" | TaskStatus>("ALL");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    setCurrentPage(1);
  }, [search, filter]);

  const {
    tasks,
    message,
    messageType,
    loading,
    loadError,
    handleTaskCreated,
    handleDeleteTask,
    handleTaskUpdated,
    handleTaskStatusUpdated,
  } = useTasks();
  const { logout } = useAuth();

  const filteredTasks = useMemo(() => {
    let result = tasks;

    if (filter !== "ALL") {
      result = result.filter((task) => task.status === filter);
    }

    if (search.trim() !== "") {
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(search.toLowerCase()) ||
          task.responsible.toLowerCase().includes(search.toLowerCase()),
      );
    }

    return result;
  }, [tasks, filter, search]);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const paginatedTasks = filteredTasks.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const totalPages = Math.ceil(filteredTasks.length / itemsPerPage);

  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">
            Bienvenido a TaskApp - Organiza y controla tus tareas
          </h1>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
          >
            Cerrar sesión
          </button>
        </header>

        {message && (
          <p
            role={messageType === "success" ? "status" : "alert"}
            className={`mb-4 ${messageType === "success" ? "text-green-600" : "text-red-500"}`}
          >
            {message}
          </p>
        )}

        <div className="mb-8">
          <TaskForm onTaskCreated={handleTaskCreated} />
        </div>

        <div className="mb-8">
          <TaskFormReducer />
        </div>

        <LayoutEffectExample />

        {loading ? (
          <p className="text-gray-500">Cargando tareas...</p>
        ) : loadError ? (
          <p className="text-red-500">
            No pudimos cargar tus tareas. Inténtalo nuevamente.
          </p>
        ) : (
          <>
            <div className="mb-4">
              <label htmlFor="task-filter" className="block mb-2 font-medium">
                Filtrar tareas
              </label>
              <select
                id="task-filter"
                value={filter}
                onChange={(e) =>
                  setFilter(e.target.value as "ALL" | TaskStatus)
                }
                className="border rounded-lg p-2 bg-white"
              >
                <option value="ALL">Todas</option>
                <option value="PENDING">Pendientes</option>
                <option value="IN_PROGRESS">En progreso</option>
                <option value="COMPLETED">Completadas</option>
              </select>
            </div>
            <label htmlFor="search">Buscar</label>
            <input
              id="search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por título o responsable..."
            />
            {tasks.length === 0 ? (
              <p>Todavía no tienes tareas. ¡Crea tu primera tarea!</p>
            ) : filteredTasks.length === 0 ? (
              <p>No hay tareas coincidentes</p>
            ) : (
              <TaskList
                tasks={paginatedTasks}
                onDeleteTask={handleDeleteTask}
                onTaskUpdated={handleTaskUpdated}
                onTaskStatusUpdated={handleTaskStatusUpdated}
              />
            )}
            <div>
              <button
                onClick={() => setCurrentPage((previous) => previous - 1)}
                disabled={currentPage === 1}
              >
                Anterior
              </button>
              <span>
                {totalPages === 0
                  ? "No hay páginas disponibles"
                  : `Página ${currentPage} de ${totalPages}`}
              </span>
              <button
                onClick={() => setCurrentPage((previous) => previous + 1)}
                disabled={currentPage === totalPages}
              >
                Siguiente
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default DashboardPage;
