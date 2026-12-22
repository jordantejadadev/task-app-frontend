import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import TaskForm from "./TaskForm";

describe("TaskForm", () => {
  it("debe renderizar los campos del formulario", () => {
    const onTaskCreated = vi.fn();

    render(<TaskForm onTaskCreated={onTaskCreated} />);

    expect(screen.getByPlaceholderText("Título")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Descripción")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Responsable")).toBeInTheDocument();
  });

  it("debe permitir escribir en los campos", async () => {
    const user = userEvent.setup();
    const onTaskCreated = vi.fn();

    render(<TaskForm onTaskCreated={onTaskCreated} />);

    const titleInput = screen.getByPlaceholderText("Título");
    const descriptionInput = screen.getByPlaceholderText("Descripción");
    const responsibleInput = screen.getByPlaceholderText("Responsable");

    await user.type(titleInput, "Aprender React");
    await user.type(descriptionInput, "Practicar pruebas");
    await user.type(responsibleInput, "Jordan");

    expect(titleInput).toHaveValue("Aprender React");
    expect(descriptionInput).toHaveValue("Practicar pruebas");
    expect(responsibleInput).toHaveValue("Jordan");
  });

  it("debe llamar a onTaskCreated al enviar el formulario", async () => {
    const user = userEvent.setup();
    const onTaskCreated = vi.fn().mockResolvedValue(true);

    render(<TaskForm onTaskCreated={onTaskCreated} />);

    await user.type(screen.getByPlaceholderText("Título"), "Aprender React");
    await user.type(
      screen.getByPlaceholderText("Descripción"),
      "Practicar testing",
    );
    await user.type(screen.getByPlaceholderText("Responsable"), "Jordan");

    await user.click(screen.getByRole("button", { name: /crear tarea/i }));

    expect(onTaskCreated).toHaveBeenCalledTimes(1);
    expect(onTaskCreated).toHaveBeenCalledWith({
      title: "Aprender React",
      description: "Practicar testing",
      responsible: "Jordan",
    });
  });

  it("debe mantener los datos si falla la creación de la tarea", async () => {
    const user = userEvent.setup();
    const onTaskCreated = vi.fn().mockResolvedValue(false);

    render(<TaskForm onTaskCreated={onTaskCreated} />);

    const titleInput = screen.getByPlaceholderText("Título");

    await user.type(titleInput, "Aprender React");
    await user.type(
      screen.getByPlaceholderText("Descripción"),
      "Practicar testing",
    );
    await user.type(screen.getByPlaceholderText("Responsable"), "Jordan");
    await user.click(screen.getByRole("button", { name: /crear tarea/i }));

    expect(titleInput).toHaveValue("Aprender React");
    expect(onTaskCreated).toHaveBeenCalledTimes(1);
  });

  it("debe deshabilitar el botón mientras se crea la tarea", async () => {
    const user = userEvent.setup();

    let resolveCreation!: (value: boolean) => void;

    const onTaskCreated = vi.fn(
      () =>
        new Promise<boolean>((resolve) => {
          resolveCreation = resolve;
        }),
    );

    render(<TaskForm onTaskCreated={onTaskCreated} />);

    await user.type(screen.getByPlaceholderText("Título"), "Aprender React");
    await user.type(
      screen.getByPlaceholderText("Descripción"),
      "Practicar testing",
    );
    await user.type(screen.getByPlaceholderText("Responsable"), "Jordan");

    const button = screen.getByRole("button", { name: /crear tarea/i });

    await user.click(button);

    expect(button).toBeDisabled();

    resolveCreation(true);

    expect(
      await screen.findByRole("button", { name: /crear tarea/i }),
    ).toBeEnabled();
  });

  it("debe mantener los campos y finalizar la carga si ocurre un error", async () => {
    const user = userEvent.setup();

    const onTaskCreated = vi
      .fn()
      .mockRejectedValue(new Error("Error al crear"));

    render(<TaskForm onTaskCreated={onTaskCreated} />);

    await user.type(screen.getByPlaceholderText("Título"), "Aprender React");
    await user.type(
      screen.getByPlaceholderText("Descripción"),
      "Practicar testing",
    );
    await user.type(screen.getByPlaceholderText("Responsable"), "Jordan");

    await user.click(screen.getByRole("button", { name: /crear tarea/i }));

    expect(screen.getByPlaceholderText("Título")).toHaveValue("Aprender React");
    expect(screen.getByPlaceholderText("Descripción")).toHaveValue(
      "Practicar testing",
    );
    expect(screen.getByPlaceholderText("Responsable")).toHaveValue("Jordan");

    expect(screen.getByRole("button", { name: /crear tarea/i })).toBeEnabled();
  });
});
