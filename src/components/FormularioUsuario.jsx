import {useState} from "react";

function FormularioUsuario() {

    const [usuario, setUsuario] = useState({
        nombre: "",
        email: "",
        edad: "",
    });

    const actualizarCampo = (event) => {
        const {name, value} = event.target;

        setUsuario(
            {...usuario, [name]: value}
        );
    };

    return (
        <div>
            <input
                name="nombre"
                value={usuario.nombre}
                onChange={actualizarCampo}
                placeholder="Nombre"
            />

            <input
                name="email"
                value={usuario.email}
                onChange={actualizarCampo}
                placeholder="Email"
            />

            <input
                name="edad"
                value={usuario.edad}
                onChange={actualizarCampo}
                placeholder="Edad"
            />

            <pre>{JSON.stringify(usuario, null, 2)}</pre>
        </div>
    );
}

export default FormularioUsuario;