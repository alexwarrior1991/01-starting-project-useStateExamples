import {useState} from "react";

function SelectorColor() {
    const [color, setColor] = useState("rojo");

    return (
        <div>
            <select
                value={color}
                onChange={(event) => setColor(event.target.value)}
            >
                <option value="rojo">Rojo</option>
                <option value="azul">Azul</option>
                <option value="verde">Verde</option>
            </select>

            <p>Color seleccionado: {color}</p>
        </div>
    );
}

export default SelectorColor;