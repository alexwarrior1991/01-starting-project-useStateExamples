import {useState} from "react";
import Contador from "./components/Contador";
import InputTexto from "./components/InputTexto";
import MostrarOcultar from "./components/MostrarOcultar";
import ModoOscuro from "./components/ModoOscuro";
import FormularioUsuario from "./components/FormularioUsuario";
import ListaTareas from "./components/ListaTareas";
import CheckboxEjemplo from "./components/CheckboxEjemplo";
import SelectorColor from "./components/SelectorColor";
import ContadorSeguro from "./components/ContadorSeguro";
import BuscadorUsuarios from "./components/BuscadorUsuarios";
import AplicarDescuento from "./components/AplicarDescuento";
import Acordeon from "./components/Acordeon";
import Galeria from "./components/Galeria";
import Cronometro from "./components/Cronometro";
import Warning from "./components/Warning";
import StyleToggler from "./components/StyleToggler";
import MovingDot from "./components/MovingDot";
import ScoreBoard from "./components/ScoreBoard";

const ejemplos = [
    {
        id: "contador",
        titulo: "Contador",
        componente: <Contador/>
    },
    {
        id: "input-texto",
        titulo: "Input de texto",
        componente: <InputTexto/>,
    },
    {
        id: "mostrar-ocultar",
        titulo: "Mostrar / ocultar",
        componente: <MostrarOcultar/>,
    },
    {
        id: "modo-oscuro",
        titulo: "Modo oscuro",
        componente: <ModoOscuro/>
    },
    {
        id: "formulario-usuario",
        titulo: "Formulario con objeto",
        componente: <FormularioUsuario/>,
    },
    {
        id: "lista-tareas",
        titulo: "Lista de tareas",
        componente: <ListaTareas/>,
    },
    {
        id: "checkbox",
        titulo: "Checkbox",
        componente: <CheckboxEjemplo/>,
    },
    {
        id: "selector-color",
        titulo: "Selector color",
        componente: <SelectorColor/>,
    },
    {
        id: "contador-seguro",
        titulo: "Actualización funcional",
        componente: <ContadorSeguro/>,
    },
    {
        id: "buscador",
        titulo: "Buscador",
        componente: <BuscadorUsuarios/>,
    },
    {
        id: "descuento",
        titulo: "Aplicar descuento",
        componente: <AplicarDescuento/>,
    },
    {
        id: "acordeon",
        titulo: "Preguntas y respuestas",
        componente: <Acordeon/>,
    },
    {
        id: "galeria",
        titulo: "Galeria de imagenes",
        componente: <Galeria/>,
    },
    {
        id: "cronometro",
        titulo: "Cronometro",
        componente: <Cronometro/>,
    },
    {
        id: "warning",
        titulo: "Warning window",
        componente: <Warning/>,
    },
    {
        id: "style-toggler",
        titulo: "Style Toggler",
        componente: <StyleToggler/>,
    },
    {
        id: "movingDot",
        titulo: "Moving dot",
        componente: <MovingDot/>,
    },
    {
        id: "scoreBoard",
        titulo: "Score Board",
        componente: <ScoreBoard/>,
    },
];

function App() {

    const [ejemploActivo, setEjemploActivo] = useState(ejemplos[0].id);

    const ejemploSeleccionado = ejemplos.find(
        ejemplo => ejemplo.id === ejemploActivo
    );

    return (
        <main style={{padding: "24px", fontFamily: "Arial, sans-serif"}}>

            <h1>Ejemplos de useState</h1>

            <nav style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
                {
                    ejemplos.map((ejemplo) => (
                        <button
                            key={ejemplo.id}
                            onClick={() => setEjemploActivo(ejemplo.id)}
                        >
                            {ejemplo.titulo}
                        </button>
                    ))
                }
            </nav>

            <section style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "16px",
                marginTop: "20px",
            }}>
                <h2>{ejemploSeleccionado.titulo}</h2>
                {ejemploSeleccionado.componente}

            </section>
        </main>
    );
}

export default App;
