import {useState} from "react";

function ModoOscuro() {
    const [modoOscuro, setModoOscuro] = useState(false);

    const estilos = {
        backgroundColor: modoOscuro ? "#222" : "#f4f4f4",
        color: modoOscuro ? "#fff" : "#222",
        padding: "16px",
        borderRadius: "8px",
    };

    return (
        <div style={estilos}>
            <p>Modo actual: {modoOscuro ? "oscuro" : "claro"}</p>

            <button onClick={() => setModoOscuro(!modoOscuro)}>
                Cambiar modo
            </button>
        </div>
    );
}

export default ModoOscuro;