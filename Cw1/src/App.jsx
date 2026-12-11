import 'bootstrap/dist/css/bootstrap.css';
import { useEffect, useState } from 'react';


const App = () => {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  const [laps, setLaps] = useState([])

  useEffect(() => {
    if (!running) return undefined
    const intervalId = setInterval(() => setSeconds((value) => value + 1), 1000)
    return () => clearInterval(intervalId)
  }, [running])

  const addLap = () => {
    const nextLaps = [...laps, seconds]
    setLaps(nextLaps)
    console.log(nextLaps)
  }

  const reset = () => {
    setSeconds(0)
    setLaps([])
    console.log([])
  }

  return (
    <div className='container mt-4'>
      <h2>Stoper</h2>
      <h1 className='display-4'>{seconds} s</h1>
      <div className='btn-group mb-4' role='group'>
        <button type='button' className='btn btn-success' onClick={() => setRunning(true)} disabled={running}>Start</button>
        <button type='button' className='btn btn-danger' onClick={() => setRunning(false)} disabled={!running}>Stop</button>    
        <button type='button' className='btn btn-secondary' onClick={reset} disabled={running}>Reset</button>         
        <button type='button' className='btn btn-info' onClick={addLap} disabled={!running}>Okrążenie</button>                
      </div>

      <ol className='list-group list-group-numbered' style={{maxWidth: '16rem'}}>
        {laps.map((lap, index) => (
          <li key={index} className='list-group-item'>
            {lap} s
          </li>
        ))}
      </ol>
    </div>
  )
}

export default App