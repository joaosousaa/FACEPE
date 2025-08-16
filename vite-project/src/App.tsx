import Contador from './Componentes/Contador/Contador'
import BotaoTexto from './Componentes/BotaoTexto/BotaoTexto'
import Texto from './Componentes/Texto/Texto'

function App() {

  return (
    <div className='w-[1000px]'>

      <h1 className='text-center text-4xl text-gray-200 font-bold mb-8'>Exemplos de Componentes</h1>

      <div className="grid grid-cols-2 gap-4 pb-4">

        <div className='bg-gray-700 rounded-2xl p-8'>
          <Contador />
        </div>

        <div className='bg-gray-700 rounded-2xl p-8'>
          <BotaoTexto />
        </div>

      </div>

      <div className='bg-gray-700 rounded-2xl p-8'>
        <Texto />
      </div>

    </div>
  )
}

export default App
