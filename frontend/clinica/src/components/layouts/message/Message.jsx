import { useState, useEffect } from 'react'
import bus from '../../../utils/bus'
import './Message.css'

function Message() {
    const [visibility, setVisibility] = useState(false)
    const [message, setMessage] = useState("")
    const [type, setType] = useState("")

    useEffect(()=>{
        bus.addListener('flash', ({message, type}) => {
            setMessage(message)
            setType(type)
            setVisibility(true)

            setTimeout(() => {
                setVisibility(false)
            }, 1500)
        })
    }, [])

    return (
        visibility && (
            <div className={`message ${type}`}>{message}</div>
        )
    )
}

export default Message;