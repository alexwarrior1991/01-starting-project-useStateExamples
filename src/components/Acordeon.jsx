import {useState} from "react";

const faqs = [
    {id: 1, pregunta: "¿Qué es React?", respuesta: "Una biblioteca de JavaScript para interfaces de usuario."},
    {
        id: 2,
        pregunta: "¿Qué es un Hook?",
        respuesta: "Funciones que permiten usar estado y otras características de React."
    },
];

function Acordeon() {
    // Guardamos el ID del elemento abierto, o null si todos están cerrados
    const [idAbierto, setIdAbierto] = useState(null);

    const toggle = (id) => {
        setIdAbierto(idAbierto === id ? null : id);
    };

    console.log(idAbierto);

    return (
        <div>
            {
                faqs.map(faq => (
                    <div key={faq.id} style={{borderBottom: "1px solid #ccc", marginBottom: "8px"}}>

                        <button onClick={() => toggle(faq.id)} style={{fontWeight: "bold", display: "block"}}>
                            {faq.pregunta} {idAbierto === faq.id ? "▲" : "▼"}
                        </button>
                        {idAbierto === faq.id && <p>{faq.respuesta}</p>}

                    </div>
                ))
            }
        </div>
    );
}

export default Acordeon;