import 'bootstrap/dist/css/bootstrap.css';
import { useState } from 'react';
import { useEffect } from 'react';

const [pytanie, setPytanie] = useState({
  tresc: "Ile bitów ma jeden bajt?", 
  odpowiedzi: ['4', '8', '16', '32'],
  poprawnyIndex: 1
})

const App = () => {
  return (
    <div>
      <p>Hello world</p>
    </div>
  )
}

export default App