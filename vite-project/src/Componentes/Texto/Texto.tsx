import { useState } from "react";

function Texto() {
    const [texto, setTexto] = useState("");

    return (
        <div className="">
            <h2 className="text-xl font-semibold mb-4">Digite algo:</h2>

            {/* Input controlado */}
            <input
                type="text"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Digite aqui"
                className="w-full px-3 py-2 text-xl border border-gray-300 rounded "
            />

            {/* Texto que aparece em tempo real */}
            <p className="mt-5 text-xl">
                Você digitou: <strong>{texto}</strong>
            </p>
        </div>
    );
}

export default Texto;
