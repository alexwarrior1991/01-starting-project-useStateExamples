import {useState} from "react";

function ListaTareas() {
    const [tareas, setTareas] = useState([]);
    const [texto, setTexto] = useState("");

    const agregarTarea = () => {
        if (texto.trim() === "") return;

        const nuevaTarea = {
            id: Date.now(),
            texto,
            completada: false
        };

        setTareas([...tareas, nuevaTarea]);
        setTexto("");
    };

    const cambiarCompletada = (id) => {
        setTareas(
            tareas.map(
                tarea => tarea.id === id ? {...tarea, completada: !tarea.completada} : tarea
            )
        );
    };

    const eliminarTarea = (id) => {
        setTareas(
            tareas.filter(tarea => tarea.id !== id)
        );
    };

    return (
        <div>
            <input
                value={texto}
                onChange={(event) => setTexto(event.target.value)}
                placeholder="Nueva tarea"
            />

            <button onClick={agregarTarea}>Agregar</button>

            <ul>

                {
                    tareas.map(
                        tarea => (
                            <li key={tarea.id}>

                                <span
                                    style={{
                                        textDecoration: tarea.completada ? "line-through" : "none",
                                    }}
                                >
                                    {tarea.texto}
                                </span>

                                <button onClick={() => cambiarCompletada(tarea.id)}>
                                    {tarea.completada ? "Desmarcar" : "Completar"}
                                </button>

                                <button onClick={() => eliminarTarea(tarea.id)}>
                                    Eliminar
                                </button>
                            </li>
                        )
                    )
                }

            </ul>
        </div>
    );
}

export default ListaTareas;