import { useState, useRef, useEffect } from "react";
import type { CreateTaskRequest } from "../types/task";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { taskSchema, type TaskFormData } from "../schemas/taskSchema";

interface TaskFormProps {
  onTaskCreated: (task: CreateTaskRequest) => Promise<boolean>;
}

function TaskForm({ onTaskCreated }: TaskFormProps) {
  const {
    register,
    handleSubmit: handleFormSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    mode: "onBlur",
    defaultValues: {
      title: "",
      description: "",
      responsible: "",
    },
  });

  const description = watch("description") ?? "";

  // const [title, setTitle] = useState("");
  // const [description, setDescription] = useState("");
  // const [responsible, setResponsible] = useState("");
  // const [loading, setLoading] = useState(false);
  // const titleRef = useRef<HTMLInputElement>(null);
  // const [errors, setErrors] = useState({
  //   title: "",
  //   responsible: "",
  // });

  // useEffect(() => {
  //   titleRef.current?.focus();
  // }, []);

  // const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
  //   event.preventDefault();

  //   try {
  //     setLoading(true);

  //     const cleanTitle = title.trim();
  //     const cleanDescription = description.trim();
  //     const cleanResponsible = responsible.trim();

  //     const newErrors = {
  //       title: !cleanTitle ? "El título es obligatorio" : "",
  //       responsible: !cleanResponsible ? "El responsable es obligatorio" : "",
  //     };

  //     // setErrors(newErrors);

  //     if (newErrors.title || newErrors.responsible) {
  //       return;
  //     }

  //     const success = await onTaskCreated({
  //       title: cleanTitle,
  //       description: cleanDescription,
  //       responsible: cleanResponsible,
  //     });

  //     if (success) {
  //       setTitle("");
  //       setDescription("");
  //       setResponsible("");
  //     }
  //   } catch (error) {
  //     console.error("Error al crear la tarea: ", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleCreateTask = async (data: TaskFormData) => {
    try {
      const success = await onTaskCreated(data);

      if (success) {
        reset();
      }
    } catch (error) {
      console.error("Error al crear la tarea: ", error);
    }
  };

  return (
    <form
      onSubmit={handleFormSubmit(handleCreateTask)}
      className="bg-white p-6 rounded-xl shadow space-y-4"
    >
      <h2 className="text-xl font-bold">Crear tarea</h2>
      {/* <input
        ref={titleRef}
        type="text"
        className="w-full border p-3 rounded-lg"
        placeholder="Título"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          if (e.target.value.trim()) {
            setErrors((previousErrors) => ({
              ...previousErrors,
              title: "",
            }));
          }
        }}
        maxLength={100}
      />
      {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>} */}
      <label htmlFor="title">Título</label>
      <input
        id="title"
        {...register("title")}
        type="text"
        className="w-full border p-3 rounded-lg"
        placeholder="Título"
        aria-invalid={!!errors.title}
        aria-describedby={errors.title ? "title-error" : undefined}
      />
      {errors.title && (
        <p id="title-error" className="text-red-500 text-sm">
          {errors.title.message}
        </p>
      )}
      {/* <textarea
        className="w-full border p-3 rounded-lg"
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        maxLength={500}
      />
      <p className="text-sm text-gray-500 text-right">
        {description.length}/500 caracteres
      </p> */}
      <label htmlFor="description">Descripción</label>
      <textarea
        id="description"
        {...register("description")}
        className="w-full border p-3 rounded-lg"
        placeholder="Descripción"
      />
      <p className="text-sm text-gray-500 text-right">
        {description.length}/500 caracteres
      </p>
      {errors.description && (
        <p className="text-red-500 textm-sm">{errors.description.message}</p>
      )}
      {/* <input
        className="w-full border p-3 rounded-lg"
        placeholder="Responsable"
        value={responsible}
        onChange={(e) => {
          setResponsible(e.target.value);
          if (e.target.value.trim()) {
            setErrors((previousErrors) => ({
              ...previousErrors,
              responsible: "",
            }));
          }
        }}
        maxLength={100}
      />
      {errors.responsible && (
        <p className="text-red-500 text-sm">{errors.responsible}</p>
      )} */}
      <label htmlFor="responsible">Responsable</label>
      <input
        id="responsible"
        {...register("responsible")}
        className="w-full border p-3 rounded-lg"
        placeholder="Responsable"
      />
      {errors.responsible && (
        <p className="text-red-500 text-sm">{errors.responsible.message}</p>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="bg-blue-600 text-white px-5 py-2 disabled:opacity-50"
      >
        {isSubmitting ? "Creando..." : "Crear tarea"}
      </button>
      <button type="button" onClick={() => setValue("title", "")}>
        Limpiar títuto
      </button>
    </form>
  );
}

export default TaskForm;
