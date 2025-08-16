import { useState } from "react";

function BotaoTexto() {
  const [visivel, setVisivel] = useState(true);

  function toggleVisibilidade() {
    setVisivel(!visivel);
  }

  return (
    <div className="text-center">
      <button
        onClick={toggleVisibilidade}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
      >
        {visivel ? "Esconder" : "Mostrar"} texto
      </button>

      {visivel && (
        <p className="mt-4 text-lg ">
          Aqui está o texto que pode ser escondido!
        </p>
      )}
    </div>
  );
}

export default BotaoTexto;
