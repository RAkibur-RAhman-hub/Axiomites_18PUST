import React from 'react'

import Frontpage from './components/Frontpage.jsx'

const App = () => {
  const user = [
    {
      name: 'Rakibur Rahman',
      id: '260621',
      address: 'Brahmanbaria sadar, Brahmanbaria, Bangladesh',
      phone: '01614534092',
      img: 'https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp',
      fb: 'https://www.facebook.com/rakibur.rahman.155110',
    },
    {
      name: 'Mafruja Akter',
      id: '260622',
      address: 'Brahmanbaria sadar, Brahmanbaria, Bangladesh',
      phone: '01614534093',
      img: 'https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp',
      fb: 'https://www.facebook.com/mafroja.akther.2025'
    },
    {
      name: 'Shadin Rahman',
      id: '260623',
      address: 'Brahmanbaria sadar, Brahmanbaria, Bangladesh',
      phone: '01614534094',
      img: 'https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp',
      fb: 'https://www.facebook.com/profile.php?id=61552595883596'
    }
  ]
  return (
    <div className='h-screen w-screen flex flex-col justify-between overflow-auto'> 

      <Frontpage user = {user}/>

    </div>
  )
}

export default App
