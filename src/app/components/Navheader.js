import React from 'react'

function Navheader() {
  return (
    <header className='text-center'>
        <h1 className='text-4xl bg-gradient-to-r from-blue-700 via-cyan-500 to-blue-700 font-extrabold text-transparent bg-clip-text shadow-lg inline-block' style={{ filter: 'drop-shadow(0 0 10px rgba(225, 225, 255, 0.9))' }}>KAIFACE | PREDICT MASINIS FACE</h1>
        <p className='text-gray-100'>Ramal Berdasarkan Selfie</p>
    </header>
  )
}

export default Navheader