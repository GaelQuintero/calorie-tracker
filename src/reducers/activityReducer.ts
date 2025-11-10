import type { Activity } from "../types"
//Son las acciones que nos ayudaran a describir que es lo que esta pasando y que informacion modificara en la parte del state
//Una accion consta de dos partes, type = descripcion - nombre de la funcion que se desea ejecutar y el paylod que es la informacion que modifica - agrega al state
//Se pueden agregar multiples actions usando un union | y luego la misma sintaxis
export type ActivityActions =
    { type: 'save-activity', paylod: { newActivity: Activity } } |
    { type: 'set-activeId', paylod: { id: Activity['id'] } } |
    { type: 'delete-activity', paylod: { id: Activity['id'] } } |
    { type: 'refresh-activities' }


export type ActivityState = {
    activities: Activity[]
    activeId: Activity['id']
    messageButton: string
}

const localStorageActivities = (): Activity[] => {
    const activities = localStorage.getItem('activities')
    return activities ? JSON.parse(activities) : []
}



export const initialState: ActivityState = {
    activities: localStorageActivities(),
    activeId: '',
    messageButton: 'Guardar'
}


export const activityReducer = (state: ActivityState = initialState, action: ActivityActions) => {

    if (action.type === 'save-activity') {
        //Este codigo maneja la logica para modificar el state
        let updatedActivities: Activity[] = [];

        if (state.activeId) {
            updatedActivities = state.activities.map(activity => activity.id === state.activeId ? action.paylod.newActivity : activity)
        } else {
            updatedActivities = [...state.activities, action.paylod.newActivity]
        }
        return { //Siempre se usara un return al final de cada condicional
            ...state,
            activities: updatedActivities,
            activeId: '',
            messageButton: 'Guardar'
        }
    }

    if (action.type === 'set-activeId') {
        return {
            ...state,
            activeId: action.paylod.id,
            messageButton: 'Actualizar'
        }
    }

    if (action.type === 'delete-activity') {
        return {
            ...state,
            activities: state.activities.filter(activity => activity.id !== action.paylod.id),
            messageButton: 'Guardar'
        }
    }

    if (action.type === 'refresh-activities') {
        return {
            activities: [],
            activeId : '',
            messageButton: 'Guardar'
        }
    }
    return state;

}