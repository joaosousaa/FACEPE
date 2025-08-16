import { useState } from "react";

function Contador() {
    
    const [contador, setContador] = useState(0);

    function incrementar() {
        setContador(contador + 1);
    }

    function resetar() {
        setContador(0);
    }

    return (
        <div className="text-center">
            <h1 className="text-[50px] mb-4">Contador: {contador}</h1>

            <button
                onClick={incrementar}
                className="mr-3 "
            >
                +1
            </button>

            <button onClick={resetar}>
                Resetar
            </button>
        </div>
    );
}

export default Contador;
