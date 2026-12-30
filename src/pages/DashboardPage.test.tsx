import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import DashboardPage from "./DashboardPage";
import useTasks from "../hooks/useTasks";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";
import type { Task } from "../types/task";

vi.mock("../hooks/useTasks", () => ({
  default: vi.fn(),
}));

vi.mock("../context/AuthContext", () => ({
  useAuth: vi.fn(),
}));

vi.mock("react-router", () => ({
  useNavigate: vi.fn(),
}));

vi.mock("../components/TaskForm", () => ({
  default: () => <div>TaskForm mock</div>,
}));

vi.mock("../components/TaskFormReducer", () => ({
  default: () => <div>TaskFormReducer mock</div>,
}));

vi.mock("../components/LayoutEffectExample", () => ({
  default: () => <div>LayoutffectExample mock</div>,
}));

vi.mock("../components/TaskList", () => ({
  default: ({ tasks }: { tasks: Task[] }) => (
    <div>
      {tasks.map((task) => (
        <p key={task.id}>{task.title}</p>
      ))}
    </div>
  ),
}));

const mockTasks: Task[] = [
  {
    id: 1,
    title: "Aprender React",
    description: "Estudiar hooks",
    responsible: "Jordan",
    status: "PENDING",
    createdAt: "2026-12-15T10:00:00",
  },
  {
    id: 2,
    title: "Aprender TypeScript",
    description: "Estudiar tipos",
    responsible: "Maria",
    status: "IN_PROGRESS",
    createdAt: "2026-12-15T11:00:00",
  },
  {
    id: 3,
    title: "Practicar testing",
    description: "Estudiar Vitest",
    responsible: "Carlos",
    status: "COMPLETED",
    createdAt: "2026-12-15T12:00:00",
  },
];

const mockTasksForPagination: Task[] = Array.from(
  { length: 12 },
  (_, index) => ({
    id: index + 1,
    title: `Tarea ${index + 1}`,
    description: `Descripción ${index + 1}`,
    responsible: "Jordan",
    status: "PENDING",
    createdAt: "2026-12-15T10:00:00",
  }),
);

const mockedUseTasks = vi.mocked(useTasks);
const mockedUseAuth = vi.mocked(useAuth);
const mockedUseNavigate = vi.mocked(useNavigate);

beforeEach(() => {
  vi.clearAllMocks();

  mockedUseTasks.mockReturnValue({
    tasks: mockTasks,
    message: "",
    messageType: "success",
    loading: false,
    loadError: false,
    handleTaskCreated: vi.fn(),
    handleDeleteTask: vi.fn(),
    handleTaskUpdated: vi.fn(),
    handleTaskStatusUpdated: vi.fn(),
  });

  mockedUseAuth.mockReturnValue({
    isAuthenticated: true,
    login: vi.fn(),
    logout: vi.fn(),
  });

  mockedUseNavigate.mockReturnValue(vi.fn());
});

describe("DashboardPage", () => {
  it("debe mostrar las tareas que coincidan con la búsqueda por título", async () => {
    const user = userEvent.setup();

    render(<DashboardPage />);

    const searchInput = screen.getByPlaceholderText(
      "Buscar por título o responsable...",
    );

    await user.type(searchInput, "React");

    expect(screen.getByText("Aprender React")).toBeInTheDocument();
    expect(screen.queryByText("Aprender TypeScript")).not.toBeInTheDocument();
    expect(screen.queryByText("Practicar testing")).not.toBeInTheDocument();
  });

  it("debe mostrar las tareas que coincidan con el responsable", async () => {
    const user = userEvent.setup();

    render(<DashboardPage />);

    const searchInput = screen.getByPlaceholderText(
      "Buscar por título o responsable...",
    );

    await user.type(searchInput, "Maria");

    expect(screen.getByText("Aprender TypeScript")).toBeInTheDocument();
    expect(screen.queryByText("Aprender React")).not.toBeInTheDocument();
    expect(screen.queryByText("Practicar testing")).not.toBeInTheDocument();
  });

  it("debe mostrar solamente las tareas pendientes", async () => {
    const user = userEvent.setup();

    render(<DashboardPage />);

    const filterSelect = screen.getByLabelText("Filtrar tareas");

    await user.selectOptions(filterSelect, "PENDING");

    expect(screen.getByText("Aprender React")).toBeInTheDocument();

    expect(screen.queryByText("Aprender TypeScript")).not.toBeInTheDocument();

    expect(screen.queryByText("Practicar testing")).not.toBeInTheDocument();
  });

  it("debe combinar la búsqueda con el filtro de estado", async () => {
    const user = userEvent.setup();

    render(<DashboardPage />);

    const filterSelect = screen.getByLabelText("Filtrar tareas");
    const searchInput = screen.getByPlaceholderText(
      "Buscar por título o responsable...",
    );

    await user.selectOptions(filterSelect, "PENDING");
    await user.type(searchInput, "React");

    expect(screen.getByText("Aprender React")).toBeInTheDocument();

    expect(screen.queryByText("Aprender TypeScript")).not.toBeInTheDocument();

    expect(screen.queryByText("Practicar testing")).not.toBeInTheDocument();
  });

  it("debe mostrar solamente cinco tareas en la primera página", () => {
    mockedUseTasks.mockReturnValue({
      tasks: mockTasksForPagination,
      message: "",
      messageType: "success",
      loading: false,
      loadError: false,
      handleTaskCreated: vi.fn(),
      handleDeleteTask: vi.fn(),
      handleTaskUpdated: vi.fn(),
      handleTaskStatusUpdated: vi.fn(),
    });

    render(<DashboardPage />);

    expect(screen.getByText("Tarea 1")).toBeInTheDocument();
    expect(screen.getByText("Tarea 2")).toBeInTheDocument();
    expect(screen.getByText("Tarea 3")).toBeInTheDocument();
    expect(screen.getByText("Tarea 4")).toBeInTheDocument();
    expect(screen.getByText("Tarea 5")).toBeInTheDocument();
    expect(screen.queryByText("Tarea 6")).not.toBeInTheDocument();
  });

  it("debe mostrar las siguientes cinco tareas al pulsar Siguiente", async () => {
    const user = userEvent.setup();

    mockedUseTasks.mockReturnValue({
      tasks: mockTasksForPagination,
      message: "",
      messageType: "success",
      loading: false,
      loadError: false,
      handleTaskCreated: vi.fn(),
      handleDeleteTask: vi.fn(),
      handleTaskUpdated: vi.fn(),
      handleTaskStatusUpdated: vi.fn(),
    });

    render(<DashboardPage />);

    await user.click(screen.getByRole("button", { name: "Siguiente" }));

    expect(screen.getByText("Tarea 6")).toBeInTheDocument();
    expect(screen.getByText("Tarea 7")).toBeInTheDocument();
    expect(screen.getByText("Tarea 10")).toBeInTheDocument();

    expect(screen.queryByText("Tarea 1")).not.toBeInTheDocument();
    expect(screen.queryByText("Tarea 2")).not.toBeInTheDocument();
  });

  it("debe regresar a la primera página al pulsar Anterior", async () => {
    const user = userEvent.setup();

    mockedUseTasks.mockReturnValue({
      tasks: mockTasksForPagination,
      message: "",
      messageType: "success",
      loading: false,
      loadError: false,
      handleTaskCreated: vi.fn(),
      handleDeleteTask: vi.fn(),
      handleTaskUpdated: vi.fn(),
      handleTaskStatusUpdated: vi.fn(),
    });

    render(<DashboardPage />);

    await user.click(screen.getByRole("button", { name: "Siguiente" }));
    await user.click(screen.getByRole("button", { name: "Anterior" }));

    expect(screen.getByText("Tarea 1")).toBeInTheDocument();
    expect(screen.getByText("Tarea 5")).toBeInTheDocument();

    expect(screen.queryByText("Tarea 6")).not.toBeInTheDocument();
  });

  it("debe deshabilitar los botones en los límites de la paginación", async () => {
    const user = userEvent.setup();

    mockedUseTasks.mockReturnValue({
      tasks: mockTasksForPagination,
      message: "",
      messageType: "success",
      loading: false,
      loadError: false,
      handleTaskCreated: vi.fn(),
      handleDeleteTask: vi.fn(),
      handleTaskUpdated: vi.fn(),
      handleTaskStatusUpdated: vi.fn(),
    });

    render(<DashboardPage />);

    const previousButton = screen.getByRole("button", {
      name: "Anterior",
    });

    const nextButton = screen.getByRole("button", {
      name: "Siguiente",
    });

    expect(previousButton).toBeDisabled();

    await user.click(nextButton);
    await user.click(nextButton);
    await user.click(nextButton);

    expect(nextButton).toBeDisabled();
    expect(previousButton).toBeEnabled();
  });

  it("debe regresar a la primera página cuando cambia el filtro", async () => {
    const user = userEvent.setup();

    mockedUseTasks.mockReturnValue({
      tasks: mockTasksForPagination,
      message: "",
      messageType: "success",
      loading: false,
      loadError: false,
      handleTaskCreated: vi.fn(),
      handleDeleteTask: vi.fn(),
      handleTaskUpdated: vi.fn(),
      handleTaskStatusUpdated: vi.fn(),
    });

    render(<DashboardPage />);

    // Avanzamos hasta la segunda etapa
    await user.click(screen.getByRole("button", { name: "Siguiente" }));

    expect(screen.getByText("Página 2 de 3")).toBeInTheDocument();

    // Cambiamos el filtro
    await user.selectOptions(
      screen.getByLabelText("Filtrar tareas"),
      "COMPLETED",
    );

    // Debemos regresar a la primera página
    expect(screen.getByText("No hay tareas coincidentes")).toBeInTheDocument();
  });

  it("debe mostrar que no hay tareas registradas", async () => {
    mockedUseTasks.mockReturnValue({
      tasks: [],
      message: "",
      messageType: "success",
      loading: false,
      loadError: false,
      handleTaskCreated: vi.fn(),
      handleDeleteTask: vi.fn(),
      handleTaskUpdated: vi.fn(),
      handleTaskStatusUpdated: vi.fn(),
    });

    render(<DashboardPage />);

    expect(
      screen.getByText("Todavía no tienes tareas. ¡Crea tu primera tarea!"),
    ).toBeInTheDocument();
    expect(
      screen.queryByText("No hay tareas coincidentes"),
    ).not.toBeInTheDocument();
  });

  it("debe mostrar que no hay tareas coincidentes", async () => {
    const user = userEvent.setup();

    mockedUseTasks.mockReturnValue({
      tasks: mockTasks,
      message: "",
      messageType: "success",
      loading: false,
      loadError: false,
      handleTaskCreated: vi.fn(),
      handleDeleteTask: vi.fn(),
      handleTaskUpdated: vi.fn(),
      handleTaskStatusUpdated: vi.fn(),
    });

    render(<DashboardPage />);

    await user.type(
      screen.getByPlaceholderText("Buscar por título o responsable..."),
      "messi",
    );

    await user.selectOptions(
      screen.getByLabelText("Filtrar tareas"),
      "COMPLETED",
    );

    expect(screen.getByText("No hay tareas coincidentes")).toBeInTheDocument();
    expect(
      screen.queryByText("No hay tareas registradas"),
    ).not.toBeInTheDocument();
  });
});
