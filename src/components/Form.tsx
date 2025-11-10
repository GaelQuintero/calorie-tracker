import { useState, useEffect } from "react";
import type { ChangeEvent, FormEvent, Dispatch } from "react";
import { v4 as uuidv4 } from "uuid";
import { categories } from "../data/categories";
import type { Activity } from "../types";
import type { ActivityActions, ActivityState} from "../reducers/activityReducer";
import showAlert from "../helpers/alert";

type FormProps = {
  dispatch: Dispatch<ActivityActions>;
  state: ActivityState;
};

const initialState: Activity = {
  id: uuidv4(),
  category: 1,
  name: "",
  calories: 0,
};

const Form = ({ dispatch, state }: FormProps) => {
  const [activity, setActivity] = useState<Activity>(initialState);

  useEffect(() => {
      if(state.activeId){
       const selectActivity = state.activities.filter(stateActivity => stateActivity.id === state.activeId)[0]

       setActivity(selectActivity)
      }
  }, [state.activeId]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const messageActivity = state.activeId ? 'actualizado' : 'registrado'

    dispatch({ type: "save-activity", paylod: { newActivity: activity } });

    //Aqui fue necesario pasarle de nuevo la funcion de uuid para generar un id nuevo y evitar que se agregue el mismo id a todos
    setActivity({
      ...initialState,
      id: uuidv4(),
    });
  
    showAlert({
      title:
        activity.category === 1
          ? `La comida se ha ${messageActivity} correctamente `
          : `El ejercicio se ha ${messageActivity} correctamente`,
      message: "",
      typeIcon: "success",
      status: true,
      positionAlert: "top-end",
    });
  };

  const isValidActivity = () => {
    const { name, calories } = activity;
    return name.trim() !== "" && calories > 0;
  };

  const handleChange = (
    e: ChangeEvent<HTMLSelectElement> | ChangeEvent<HTMLInputElement>
  ) => {
    const isNumberField = ["category", "calories"].includes(e.target.id);
    setActivity({
      ...activity,
      [e.target.id]: isNumberField ? +e.target.value : e.target.value,
    });
  };


  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="space-y-5 bg-white shadow p-10 rounded-lg "
      >
        <div className="grid grid-cols-1 gap-3">
          <label htmlFor="category" className="font-bold">
            Categoria:
          </label>
          <select
            className="border border-slate-300 p-2 rounded-lg w-full bg-white"
            name="category"
            id="category"
            value={activity.category}
            onChange={handleChange}
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <label htmlFor="name" className="font-bold">
            Actividad:
          </label>
          <input
            type="text"
            id="name"
            className="border border-slate-300 p-2 rounded-lg"
            placeholder="Ej. Comida, Jugo de Naranja, Ensalada, Ejercicio, Pesas, Bicicleta"
            value={activity.name}
            onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-1 gap-3">
          <label htmlFor="calories" className="font-bold">
            Calorias:
          </label>
          <input
            type="number"
            id="calories"
            className="border border-slate-300 p-2 rounded-lg"
            placeholder="Calorias. 300 o 500"
            value={activity.calories}
            onChange={handleChange}
          />
        </div>

        <input
          type="submit"
          className="text-white bg-gray-800 hover:bg-gray-900 p-2 w-full rounded-sm text-2xl cursor-pointer uppercase font-bold disabled:opacity-10"
          value={
            activity.category === 1 ? `${state.messageButton} Comida` : `${state.messageButton} Ejercicio`
          }
          disabled={!isValidActivity()}
        />
      </form>
    </div>
  );
};

export default Form;
