import 'bootstrap/dist/css/bootstrap.css';
import { useState } from 'react';
import { useEffect } from 'react';

const QUESTION = {
  pytanie: "Ile bitów ma jeden bajt?", 
  odpowiedzi: ['4', '8', '16', '32'],
  poprawnyIndex: 1
}

const TIME_LIMIT = 30



const App = () => {
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT)
  const [running, setRunning] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [isCorrect, setIsCorrect] = useState(null)
  const [timeIsUp, setTimeIsUp] = useState(false)

  useEffect(() => {
    if (!running) return undefined
    const intervalID = setInterval(() => setTimeLeft((time) => time - 1), 1000)
    return () => clearInterval(intervalID)
  }, [running])



  return (
    <div>
      <h2>Quiz z odliczaniem czasu</h2>
      <p>
        <span className='badge bg-info'>Pozostały czas: {timeLeft} s</span>        
      </p>

      <button className='btn btn-success'>Start</button>

      <div className='card-body'>
        <h5 className='card-title'>{QUESTION.pytanie}</h5>
      </div>
    </div>
  )
}

export default App