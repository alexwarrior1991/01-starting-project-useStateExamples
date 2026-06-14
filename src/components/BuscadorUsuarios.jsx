import {useState} from "react";

const usuarios = [
    "Ana",
    "Carlos",
    "María",
    "Pedro",
    "Lucía",
    "Fernando",
];

function BuscadorUsuarios() {
    const [busqueda, setBusqueda] = useState("");

    const usuariosFiltrados = usuarios.filter((usuario) =>
        usuario.toLowerCase().includes(busqueda.toLowerCase()));

    return (
        <div>
            <input
                value={busqueda}
                onChange={(event) => setBusqueda(event.target.value)}
                placeholder="BuscarUsuario"
            />

            <ul>
                {usuariosFiltrados.map((usuario) => (
                    <li key={usuario}>{usuario}</li>
                ))}
            </ul>
        </div>
    );
}

export default BuscadorUsuarios;
