import { render, screen } from "@testing-library/react";
import TaskList from "./TaskList";
import type { Task } from "../types/task";
import { describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";

describe("TaskList", () => {
  const mockTasks: Task[] = [
    {
      id: 1,
      title: "Aprender React",
      description: "Practicar testing",
      responsible: "Jordan",
      status: "PENDING",
      createdAt: "2026-12-12T10:00:00",
    },
    {
      id: 2,
      title: "Aprender TypeScript",
      description: "Practicar interfaces",
      responsible: "Jordan",
      status: "IN_PROGRESS",
      createdAt: "2026-12-12T11:00:00",
    },
  ];

  it("debe renderizar las tareas recibidas", () => {
    render(
      <TaskList
        tasks={mockTasks}
        onDeleteTask={vi.fn()}
        onTaskUpdated={vi.fn()}
        onTaskStatusUpdated={vi.fn()}
      />,
    );

    expect(screen.getByText("Aprender React")).toBeInTheDocument();
    expect(screen.getByText("Aprender TypeScript")).toBeInTheDocument();

    expect(screen.getByText("Practicar testing")).toBeInTheDocument();
    expect(screen.getByText("Practicar interfaces")).toBeInTheDocument();
  });

  it("debe mostrar los botones correspondientes a una tarea PENDING", () => {
    render(
      <TaskList
        tasks={[mockTasks[0]]}
        onDeleteTask={vi.fn()}
        onTaskUpdated={vi.fn()}
        onTaskStatusUpdated={vi.fn()}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Iniciar tarea" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Editar" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Eliminar" }),
    ).toBeInTheDocument();
  });

  it("debe mostrar los botones correspondientes a una tarea IN_PROGRESS", () => {
    render(
      <TaskList
        tasks={[mockTasks[1]]}
        onDeleteTask={vi.fn()}
        onTaskUpdated={vi.fn()}
        onTaskStatusUpdated={vi.fn()}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Completar tarea" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Editar" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Eliminar" }),
    ).toBeInTheDocument();
  });

  it("no debe mostrar botones de acción para una tarea COMPLETED", () => {
    const completedTask: Task = {
      ...mockTasks[0],
      id: 3,
      title: "Tarea completada",
      status: "COMPLETED",
    };

    render(
      <TaskList
        tasks={[completedTask]}
        onDeleteTask={vi.fn()}
        onTaskUpdated={vi.fn()}
        onTaskStatusUpdated={vi.fn()}
      />,
    );

    expect(
      screen.queryByRole("button", { name: "Iniciar tarea" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Completar tarea" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Editar" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Eliminar" }),
    ).not.toBeInTheDocument();
  });

  it("debe llamar a onTaskStatusUpdated al iniciar una tarea", async () => {
    const user = userEvent.setup();
    const onTaskStatusUpdated = vi.fn().mockResolvedValue(true);

    render(
      <TaskList
        tasks={[mockTasks[0]]}
        onDeleteTask={vi.fn()}
        onTaskUpdated={vi.fn()}
        onTaskStatusUpdated={onTaskStatusUpdated}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Iniciar tarea" }));

    expect(onTaskStatusUpdated).toHaveBeenCalledTimes(1);
    expect(onTaskStatusUpdated).toHaveBeenCalledWith(1, "IN_PROGRESS");
  });

  it("debe llamar a onTaskStatusUpdated al completar una tarea", async () => {
    const user = userEvent.setup();
    const onTaskStatusUpdated = vi.fn().mockResolvedValue(true);

    render(
      <TaskList
        tasks={[mockTasks[1]]}
        onDeleteTask={vi.fn()}
        onTaskUpdated={vi.fn()}
        onTaskStatusUpdated={onTaskStatusUpdated}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Completar tarea" }));

    expect(onTaskStatusUpdated).toHaveBeenCalledTimes(1);
    expect(onTaskStatusUpdated).toHaveBeenCalledWith(2, "COMPLETED");
  });

  it("debe llamar a onDeleteTask al eliminar una tarea", async () => {
    const user = userEvent.setup();
    const onDeleteTask = vi.fn().mockResolvedValue(true);

    render(
      <TaskList
        tasks={[mockTasks[0]]}
        onDeleteTask={onDeleteTask}
        onTaskUpdated={vi.fn()}
        onTaskStatusUpdated={vi.fn()}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Eliminar" }));

    expect(onDeleteTask).toHaveBeenCalledTimes(1);
    expect(onDeleteTask).toHaveBeenCalledWith(1);
  });

  it("debe mostrar EditTaskForm al hacer clic en Editar", async () => {
    const user = userEvent.setup();

    render(
      <TaskList
        tasks={[mockTasks[0]]}
        onDeleteTask={vi.fn()}
        onTaskUpdated={vi.fn().mockResolvedValue(true)}
        onTaskStatusUpdated={vi.fn().mockResolvedValue(true)}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Editar" }));

    expect(screen.getByLabelText("Título")).toHaveValue("Aprender React");
    expect(screen.getByLabelText("Descripción")).toHaveValue(
      "Practicar testing",
    );
    expect(screen.getByLabelText("Responsable")).toHaveValue("Jordan");
  });

  it("debe cerrar EditTaskForm al hacer clic en Cancelar", async () => {
    const user = userEvent.setup();

    render(
      <TaskList
        tasks={[mockTasks[0]]}
        onDeleteTask={vi.fn()}
        onTaskUpdated={vi.fn().mockResolvedValue(true)}
        onTaskStatusUpdated={vi.fn().mockResolvedValue(true)}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Editar" }));

    expect(
      screen.getByRole("button", { name: "Guardar cambios" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Cancelar" }));

    expect(
      screen.queryByRole("button", { name: "Guardar cambios" }),
    ).not.toBeInTheDocument();
  });

  it("debe llamar a onTaskUpdated al guardar los cambios", async () => {
    const user = userEvent.setup();
    const onTaskUpdated = vi.fn().mockResolvedValue(true);

    render(
      <TaskList
        tasks={[mockTasks[0]]}
        onDeleteTask={vi.fn()}
        onTaskUpdated={onTaskUpdated}
        onTaskStatusUpdated={vi.fn()}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Editar" }));

    await user.clear(screen.getByLabelText("Título"));
    await user.type(screen.getByLabelText("Título"), "React avanzado");

    await user.click(screen.getByRole("button", { name: "Guardar cambios" }));

    expect(onTaskUpdated).toHaveBeenCalledTimes(1);

    expect(onTaskUpdated).toHaveBeenCalledWith(1, {
      title: "React avanzado",
      description: "Practicar testing",
      responsible: "Jordan",
    });
  });

  it("debe mantener abierto el formulario si falla la actualización", async () => {
    const user = userEvent.setup();
    const onTaskUpdated = vi.fn().mockResolvedValue(false);

    render(
      <TaskList
        tasks={[mockTasks[0]]}
        onDeleteTask={vi.fn()}
        onTaskUpdated={onTaskUpdated}
        onTaskStatusUpdated={vi.fn()}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Editar" }));

    await user.clear(screen.getByLabelText("Título"));
    await user.type(screen.getByLabelText("Título"), "React avanzado");

    await user.click(screen.getByRole("button", { name: "Guardar cambios" }));

    expect(
      screen.getByRole("button", { name: "Guardar cambios" }),
    ).toBeInTheDocument();

    expect(screen.getByLabelText("Título")).toHaveValue("React avanzado");

    expect(onTaskUpdated).toHaveBeenCalledTimes(1);
  });
});
