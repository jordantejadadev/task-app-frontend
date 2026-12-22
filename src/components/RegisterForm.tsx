import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  registerSchema,
  type RegisterFormData,
} from "../schemas/registerSchema";
import { register as registerUser } from "../services/authService";
import { useState } from "react";
import axios from "axios";

function RegisterForm() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onBlur",
    defaultValues: {
      username: "",
      password: "",
      confirmPassword: "",
    },
  });

  const handleRegister = async (data: RegisterFormData) => {
    try {
      setLoading(true);
      setMessage("");

      const response = await registerUser({
        username: data.username,
        password: data.password,
      });

      setMessage(`Usuario ${response.username} registrado correctamente`);

      reset();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setMessage(
          error.response?.data?.error ?? "No se pudo registrar el usuario",
        );
      } else {
        setMessage("Ocurrió un error inesperado");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleRegister)}>
      <div>
        <label htmlFor="username">Usuario</label>
        <input
          id="username"
          type="text"
          {...register("username")}
          placeholder="Nombre de usuario"
        />
        {errors.username && <p>{errors.username.message}</p>}
      </div>

      <div>
        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          type="password"
          {...register("password")}
          placeholder="Contraseña"
        />
        {errors.password && <p>{errors.password.message}</p>}
      </div>

      <div>
        <label htmlFor="confirmPassword">Confirmar contraseña</label>
        <input
          id="confirmPassword"
          type="password"
          {...register("confirmPassword")}
          placeholder="Confirmar contraseña"
        />
        {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}
      </div>
      {message && <p>{message}</p>}
      <button type="submit" disabled={loading}>
        {loading ? "Registrando" : "Registrarse"}
      </button>
    </form>
  );
}

export default RegisterForm;
