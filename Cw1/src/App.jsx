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

  useEffect(() => {
    if (running && timeLeft === 0){
      setRunning(false)
      setTimeIsUp(true)
      console.log('Czas minął')
    }
  }, [running, timeLeft])

  const start = () => {
    setRunning(true)
    console.log(`Start: ${TIME_LIMIT}`)
  }

  const check = (event) => {
    event.preventDefault()
    setRunning(false)
    const correct = selectedIndex === QUESTION.poprawnyIndex
    setIsCorrect(correct)
    console.log(correct ? 'Poprawna' : 'Błędna')
  }

  const restart = () => {
    setTimeLeft(TIME_LIMIT)
    setRunning(false)
    setSelectedIndex(null)
    setIsCorrect(null)
    setTimeIsUp(false)
  }

  const finished = isCorrect !== null || timeIsUp
  const answersEnabled = running && !finished


  return (
    <div>
      <h2>Quiz z odliczaniem czasu</h2>
      <p>
        <span className='badge bg-info'>Pozostały czas: {timeLeft} s</span>        
      </p>

      <button type='button' className='btn btn-success' onClick={start} disabled={running || finished}>
        Start
      </button>

      <div className='card'>
        <div className='card-body'>
          <h5 className='card-title'>{QUESTION.pytanie}</h5>
          <form onSubmit={check}>
            {QUESTION.odpowiedzi.map((answer, index) => (
              <div key={answer} className='form-check'>
                <input
                  className='form-check-input'
                  type='radio'
                  name='odpowiedz'
                  id={`odpowiedz${index}`}
                  value={index}
                  checked={selectedIndex === index}
                  onChange={() => setSelectedIndex(index)}
                  disabled={!answersEnabled}
                  />
                  <label htmlFor={`odpowiedz${index}`}>{answer}</label>
              </div>
            ))}
            <button type='submit' className='btn btn-primary' disabled={!answersEnabled || selectedIndex === null}>
              Sprawdź
            </button>
          </form>

          {finished && (
            <button type='button' className='btn btn-outline-secondary' onClick={restart}>
              Od nowa
            </button>
          )}

          {isCorrect === true && <div className='alert alert-success' role='alert'>Poprawna odpowiedź!</div>}
          {isCorrect === false && <div className='alert alert-danger' role='alert'>Błędna odpowiedź!</div>}
          {timeIsUp && <div className='alert alert-warning' role='alert'>Czas minął</div>}
        </div>      
      </div>

    </div>
  )
}

export default App