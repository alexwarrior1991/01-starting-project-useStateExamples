import {useState} from "react";

function InputTexto() {

    console.log("InputTexto renderizado");

    const [texto, setTexto] = useState("");

    return (
        <div>
            <input
                value={texto}
                onChange={e => setTexto(e.target.value)}
                placeholder="Escribe algo"
            />

            <p>Texto: {texto}</p>
        </div>
    );
}

export default InputTexto;