import bus from "../utils/bus";

export default function useFlashMessage() {
    function setFlashMessage(msg, tipo) {
        bus.emit('flash', {
            message: msg,
            type: tipo
        })
    }
    return {
        setFlashMessage
    }
}