import {useState} from "react";

function CheckboxEjemplo() {

    const [aceptado, setAceptado] = useState(false);

    return (
        <div>
            <label>
                <input
                    type="checkbox"
                    checked={aceptado}
                    onChange={(event) => setAceptado(event.target.checked)}
                />
                Acepto los términos
            </label>

            <p>{aceptado ? "Aceptado" : "No aceptado"}</p>

            <button disabled={!aceptado}>Continuar</button>
        </div>
    );
}

export default CheckboxEjemplo;