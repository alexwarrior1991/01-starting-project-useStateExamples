import {useState} from "react";

const imagenes = [
    "https://via.placeholder.com/150/ff0000",
    "https://via.placeholder.com/150/00ff00",
    "https://via.placeholder.com/150/0000ff",
];

function Galeria() {

    const [indice, setIndice] = useState(0);

    const siguiente = () => {
        setIndice(prev => (prev + 1) % imagenes.length)
    };

    const anterior = () => {
        setIndice(prev => (prev - 1 + imagenes.length) % imagenes.length);
    };

    return (
        <div style={{textAlign: "center"}}>
            <img src={imagenes[indice]} alt="Galeria" style={{borderRadius: "8px"}}/>
            <div>
                <button onClick={anterior}>Anterior</button>
                <span>{indice + 1} / {imagenes.length}</span>
                <button onClick={siguiente}>Siguiente</button>
            </div>
        </div>
    );
}

export default Galeria;