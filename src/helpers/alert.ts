import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
export const MySwal = withReactContent(Swal);

//SweetAlert no maneja los icon ni las posiciones de la alerta como string libre
type ShowAlertProps = {
    title: string
    message: string
    typeIcon: "success" | "error" | "warning" | "info" | "question" 
    status: boolean
    positionAlert : 'top-end' | "center"
}

const showAlert = ({ title, message, typeIcon, status, positionAlert }: ShowAlertProps) => {
    MySwal.fire({
        title: title,
        text: message,
        icon: typeIcon,
        toast: status,
        position: positionAlert,
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
    });
};


export default showAlert;