import React from 'react'

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-b-gray-200 shadow-md py-3 px-10 bg-white/30 z-10 backdrop-blur-md w-full sticky top-0">
      <div className="flex gap-2">

        <h1 className="text-4xl font-bold text-teal-900">Gui´xhi</h1>
      </div>



      <div className="flex gap-3">
        <button className="bg-white font-bold py-2 px-3 rounded-lg text-teal-400 hover:text-white hover:bg-teal-400">
          Iniciar Sesión
        </button>

        <button className="bg-teal-400 font-bold py-2 px-3 rounded-lg text-white hover:bg-teal-300">
          Agendar Cita
        </button>
      </div>
    </header>
  )
}
