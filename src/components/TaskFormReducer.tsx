import { useReducer } from "react";

interface FormState {
  title: string;
  description: string;
  responsible: string;
}

type FormAction =
  | { type: "SET_TITLE"; payload: string }
  | { type: "SET_DESCRIPTION"; payload: string }
  | { type: "SET_RESPONSIBLE"; payload: string }
  | { type: "RESET_FORM" };

const initialState: FormState = {
  title: "",
  description: "",
  responsible: "",
};

function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case "SET_TITLE":
      return { ...state, title: action.payload };
    case "SET_DESCRIPTION":
      return { ...state, description: action.payload };
    case "SET_RESPONSIBLE":
      return { ...state, responsible: action.payload };
    case "RESET_FORM":
      return initialState;

    default:
      return state;
  }
}

function TaskFormReducer() {
  const [form, dispatch] = useReducer(formReducer, initialState);

  return (
    <form className="space-y-4">
      <input
        type="text"
        placeholder="Título"
        value={form.title}
        onChange={(e) =>
          dispatch({ type: "SET_TITLE", payload: e.target.value })
        }
      />
      <textarea
        placeholder="Descripción"
        value={form.description}
        onChange={(e) =>
          dispatch({
            type: "SET_DESCRIPTION",
            payload: e.target.value,
          })
        }
      />
      <input
        type="text"
        placeholder="Responsable"
        value={form.responsible}
        onChange={(e) =>
          dispatch({
            type: "SET_RESPONSIBLE",
            payload: e.target.value,
          })
        }
      />
      <button
        type="button"
        onClick={() =>
          dispatch({
            type: "RESET_FORM",
          })
        }
      >
        Limpiar formulario
      </button>
    </form>
  );
}

export default TaskFormReducer;
