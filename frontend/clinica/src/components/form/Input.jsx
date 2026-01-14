import "./Input.css";

function input({ className,type, name, placeHolder, handleOnChange, value, disabled}) {
    return (
        <div className={className}>
            <input type={type} name={name} id={name} placeholder={placeHolder} onChange={handleOnChange} value={value} disabled={disabled} />
        </div>
    )
}

export default input;