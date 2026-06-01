import { useState } from "react"

export default function TrafficLight() {
    const [color, setColor] = useState(null)
    return (
        <div className="d-flex justify-content-center align-items-center vh-100">
            <div className="bg-dark row flex-column justify-content-around align-items-center" style={{ width: "300px", height: "600px" }}>
                <div className={`col-6 h-25 bg-success rounded-circle ${color === "verde" ? "selected" : ""}`} onClick={() => { setColor("verde") }}></div>
                <div className={`col-6 h-25 bg-warning rounded-circle ${color === "amarillo" ? "selected" : ""}`} onClick={() => { setColor("amarillo") }}></div>
                <div className={`col-6 h-25 bg-danger rounded-circle ${color === "rojo" ? "selected" : ""}`} onClick={() => { setColor("rojo") }}></div>
            </div>
        </div>
    )
}