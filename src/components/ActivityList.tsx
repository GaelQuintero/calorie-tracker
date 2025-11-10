import type { Activity } from "../types";
import { categories } from "../data/categories";
import { useMemo } from "react";
import type { Dispatch } from "react";
import type { ActivityActions } from "../reducers/activityReducer";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import showAlert from "../helpers/alert";

type ActivityListProps = {
  activities: Activity[];
  dispatch: Dispatch<ActivityActions>;
  handleClick?: (id: string) => void;
};

const ActivityList = ({ activities, dispatch }: ActivityListProps) => {
  //Cuando es useMemo(() => () => ), si se ponen dos () => es porque se le pasara un segundo parametro para usarlo como funcion y el primero es el callback obligatorio de useMemo

  const categoryName = useMemo(
    () => (category: Activity["category"]) =>
      categories.map((cat) => (cat.id === category ? cat.name : "")),
    []
  );

  const handleClick = (id: Activity["id"]) => {
    const activity = activities.find((activity) => activity.id === id);

    if (!activity) {
      return showAlert({
        title: "La actividad no existe",
        message: "",
        typeIcon: "error",
        status: true,
        positionAlert: "top-end",
      });
    }

    dispatch({ type: "delete-activity", paylod: { id } });

    showAlert({
      title:
        activity.category === 1
          ? `La comida se ha eliminado correctamente `
          : `El ejercicio se ha eliminado correctamente`,
      message: "",
      typeIcon: "success",
      status: true,
      positionAlert: "top-end",
    });
  };

  return (
    <>
      <h2 className="text-4xl font-bold text-slate-600 text-center">
        Comida y Actividades
      </h2>
      {activities.length === 0 ? (
        <p className="text-xl text-center text-gray-600 mt-5">No hay comidas o actividades registradas</p>
      ) : (
        <>
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="px-5 py-10 bg-white mt-5 flex justify-between "
            >
              <div className="space-y-2 relative">
                <p
                  className={`absolute -top-8 -left-8 px-10 py-2 text-white uppercase font-bold ${
                    activity.category === 1 ? "bg-lime-500" : "bg-orange-500"
                  } `}
                >
                  {categoryName(+activity.category)}
                </p>

                <p className="text-2xl font-bold pt-5">{activity.name}</p>

                <p className="font-bold text-4xl text-lime-500">
                  {activity.calories} <span>Calorias</span>
                </p>
              </div>

              <div className="flex gap-5 items-center">
                <button
                  onClick={() =>
                    dispatch({
                      type: "set-activeId",
                      paylod: { id: activity.id },
                    })
                  }
                >
                  <PencilSquareIcon className="h8 w-8 text-gray-800 cursor-pointer hover:text-gray-950" />
                </button>

                <button onClick={() => handleClick(activity.id)}>
                  <TrashIcon className="h8 w-8 text-red-500 cursor-pointer hover:text-red-600" />
                </button>
              </div>
            </div>
          ))}
        </>
      )}
    </>
  );
};

export default ActivityList;
