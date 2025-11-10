import { useReducer, useEffect, useMemo } from "react";
import { activityReducer, initialState } from "./reducers/activityReducer";
import Form from "./components/Form";
import ActivityList from "./components/ActivityList";
import { MySwal } from "./helpers/alert";
import CalorieTracker from "./components/CalorieTracker";

function App() {
  /* 
  useReducer esta conformado con state, dispatch, y dos parametros que se usan 
  para obtener las acciones que definamos en el reducer y tener un state inicializado como deseemos, que seria como useState(valor)
  state tomara los state del estado definido en el reduce
  dispatch tomara las acciones que estan en activityReducer que es nuestra funcion para manejar la logica
  useReducer(activityReducer <== funcion con la logica , initialState <== estado inicial que en este caso es []);
  */
  const [state, dispatch] = useReducer(activityReducer, initialState);

  useEffect(() => {
    localStorage.setItem("activities", JSON.stringify(state.activities));
  }, [state.activities]);

  const refreshApp = () => {
    MySwal.fire({
      icon: "warning",
      title: "¿Estas seguro de reiniciar la aplicación?",
      showCancelButton: true,
      confirmButtonText: "Reiniciar",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch({ type: "refresh-activities" });
        MySwal.fire(
          "La aplicación se ha reiniciado correctamente",
          "",
          "success"
        );
      }
    });
  };

  const CantRestartApp = () =>
    useMemo(() => state.activities.length, [state.activities]);

  return (
    <>
      <header className="bg-lime-600 py-3">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-center text-lg font-bold text-white uppercase">
            Contador de Calorias
          </h1>

          <button
            onClick={() => refreshApp()}
            className="bg-gray-800 hover:bg-gray-900 p-2 rounded-lg text-white cursor-pointer uppercase text-sm disabled:opacity-10"
            disabled={!CantRestartApp()}
          >
            Reiniciar app
          </button>
        </div>
      </header>

      <section className="bg-lime-500 py-20 px-5">
        <div className="max-w-4xl mx-auto">
          <Form dispatch={dispatch} state={state} />
        </div>
      </section>

      <section className="bg-gray-800 py-10">
        <div className="max-w-4xl mx-auto">
            <CalorieTracker activities={state.activities} />
        </div>
      </section>

      <section className="p-10 mx-auto max-w-4xl">
        <ActivityList activities={state.activities} dispatch={dispatch} />
      </section>
    </>
  );
}

export default App;
