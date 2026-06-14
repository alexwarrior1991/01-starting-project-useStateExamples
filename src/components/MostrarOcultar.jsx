import {useState} from "react";

function MostrarOcultar() {
    const [visible, setVisible] = useState(false);

    return (
        <div>
            <button onClick={() => setVisible(!visible)}>
                {visible ? "Ocultar" : "Mostrar"}
            </button>

            {visible && <p>Este texto aparece y desaparece.</p>}
        </div>
    );
}

export default MostrarOcultar;