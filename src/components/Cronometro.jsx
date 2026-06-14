import {useState} from "react";

function Cronometro() {
    const [segundos, setSegundos] = useState(0);
    const [activo, setActivo] = useState(false);

    const iniciarOParar = () => {
        setActivo(!activo);
    };

    return (
        <div>
            <p style={{fontSize: "2rem"}}>Tiempo: {segundos}s</p>
            <button onClick={iniciarOParar}>
                {activo ? "Pausar" : "Iniciar"}
            </button>
            <button onClick={() => setSegundos(0)}>Reiniciar</button>

            <button onClick={() => setSegundos(s => s + 1)}>+1 Segundo Manual</button>
        </div>
    );
}

export default Cronometro;