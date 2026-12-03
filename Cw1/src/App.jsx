import 'bootstrap/dist/css/bootstrap.css';
import { useState } from 'react';

const App = () => {

  const [cytaty, setCytaty] = useState([
    "Jedynym sposobem na wykonywanie świetnej pracy jest kochanie tego, co się robi.",
    "Sukces to suma niewielkiego wysiłku powtarzanego z dnia na dzień.",
    "Nie liczy się to, ile masz, ale to, ile dajesz innym i jak się z nimi dzielisz.",
    "Przyszłość należy do tych, którzy wierzą w piękno swoich marzeń.",
    "Najlepszy czas na zasadzenie drzewa był 20 lat temu. Drugi najlepszy czas jest teraz.",
    "Programowanie to nie pisanie kodu, to rozwiązywanie problemów."
  ])
  
  const [aktualnyCytat, setAktualnyCytat] = useState(0)
  const [wyswietleniaCytatow, setWyswietleniaCytatow] = useState([
    1,
    0,
    0,
    0,
    0,
    0
  ])

  const maxWyswietlen = Math.max(...wyswietleniaCytatow);

  const onNastepnyClick = () => {
    let wylosowanyIndeks;
    do {
      wylosowanyIndeks = Math.floor(Math.random() * cytaty.length);
    } while (wylosowanyIndeks === aktualnyCytat);

    setAktualnyCytat(wylosowanyIndeks)

    setWyswietleniaCytatow((poprzednie) => {
      const nowe = [...poprzednie];
      nowe[wylosowanyIndeks] += 1;
      return nowe;
    });

    console.log(`Quote: ${wylosowanyIndeks}`);
  }

  return (
    <div>
      <h2>Losowe cytaty</h2>
      <div className='card mb-4'>
        <blockquote className='blockquote mb-2'>{cytaty[aktualnyCytat]}</blockquote>
        <p className='text-muted'>Cytat nr {aktualnyCytat + 1}</p>
        <button type="button" className="btn btn-primary w-auto align-self-start" onClick={onNastepnyClick} disabled={cytaty.length <= 1}>Następny</button>
      </div>
      <ul className='list-group'>
        {cytaty.map((cytat, index) => (
          <li className='list-group-item d-flex justify-content-between align-items-center' key={cytat}>
            {cytat}
            <span>
              {wyswietleniaCytatow[index] === maxWyswietlen && maxWyswietlen > 0 && (
                  <span className="badge bg-warning text-dark me-1">Najczęściej</span>
                )}
              <span className='badge bg-primary rounded-pill'>{wyswietleniaCytatow[index]}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App