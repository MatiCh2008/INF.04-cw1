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

      </div>
    </div>
  )
}

export default App