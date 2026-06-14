import {useState} from "react";

function ContadorSeguro() {
    const [contador, setContador] = useState(0);

    const incrementarTresVeces = () => {
        setContador((valorAnterior) => valorAnterior + 1);
        setContador((valorAnterior) => valorAnterior + 1);
        setContador((valorAnterior) => valorAnterior + 1);
    };

    return (
        <div>
            <p>Contador: {contador}</p>

            <button onClick={incrementarTresVeces}>
                Incrementar 3 veces
            </button>
        </div>
    );
}

export default ContadorSeguro;