import 'bootstrap/dist/css/bootstrap.css';
import { useState } from 'react';

const App = () => {

  const pytania = [
    {
      pytanie: 'Który protokół działa na warstwie aplikacji modelu OSI?',
      odpowiedzi: ['HTTP', 'IP', 'Ethernet', 'ARP'],
      poprawna: 0,
    },
    {
      pytanie: 'Który hook w React przechowuje stan komponentu?',
      odpowiedzi: ['useMemo', 'useState', 'useRef', 'useId'],
      poprawna: 1,
    },
    {
      pytanie: 'Który kod statusu HTTP oznacza „Not Found”?',
      odpowiedzi: ['200', '301', '404', '500'],
      poprawna: 2,
    },
    {
      pytanie: 'Która klasa Bootstrapa tworzy kartę?',
      odpowiedzi: ['panel', 'box', 'card', 'frame'],
      poprawna: 2,
    },
    {
      pytanie: 'Jak w JavaScript zablokować domyślne wysłanie formularza?',
      odpowiedzi: [
        'event.stop()',
        'event.preventDefault()',
        'event.halt()',
        'event.cancel()',
      ],
      poprawna: 1,
    },
  ];

  const [indeks, setIndeks] = useState(0); 
  const [wybranaOdpowiedz, setWybranaOdpowiedz] = useState(null);
  const [poprawneOdpowiedzi, setPoprawneOdpowiedzi] = useState(0);
  const [czyZakonczony, setCzyZakonczony] = useState(false);

  const aktualnePytanie = pytania[indeks];
  const czyOstatniePytanie = indeks === pytania.length - 1;

  const onSubmit = (event) => {
    event.preventDefault()

    const czyPoprawna = wybranaOdpowiedz === pytania[indeks].poprawna;
    const nowyWynik = czyPoprawna ? poprawneOdpowiedzi + 1 : poprawneOdpowiedzi;

    if (czyPoprawna) {
      setPoprawneOdpowiedzi(nowyWynik)
      console.log(`Pytanie ${indeks+1}: Poprawna`)
    }
    else {
      console.log(`Pytanie ${indeks+1}: Błędna`)      
    }

    setWybranaOdpowiedz(null)

    if (indeks === pytania.length - 1) {
      setCzyZakonczony(true);
      console.log(`Wynik: ${nowyWynik}/${pytania.length}`);
    } else {
      setIndeks(indeks + 1);
    }
  }

  return (
    <div>
      <h2>Quiz</h2>
      {!czyZakonczony ? (
      <div>
        <div className="progress">
          <div className="progress-bar" role="progressbar" style={{ width: `${(indeks + 1) / pytania.length * 100}%` }}>{indeks+1} / {pytania.length}</div>
        </div>

        <form onSubmit={onSubmit}>
            <div className="card mt-3">
              <div className="card-body">
                <h5 className="card-title">{aktualnePytanie.pytanie}</h5>

                {aktualnePytanie.odpowiedzi.map((odpowiedz, opcjaIndeks) => {
                  const id = `odpowiedz-${indeks}-${opcjaIndeks}`;

                  return (
                    <div className="form-check" key={opcjaIndeks}>
                      <input
                        className="form-check-input"
                        type="radio"
                        name={`odpowiedz-${indeks}`}
                        id={id}
                        value={opcjaIndeks}
                        checked={wybranaOdpowiedz === opcjaIndeks}
                        onChange={() => setWybranaOdpowiedz(opcjaIndeks)}
                      />
                      <label className="form-check-label" htmlFor={id}>
                        {odpowiedz}
                      </label>
                    </div>
                  );
                })}

                <button
                  type="submit"
                  className="btn btn-primary mt-3"
                  disabled={wybranaOdpowiedz === null}
                >
                  {czyOstatniePytanie ? 'Zakończ' : 'Dalej'}
                </button>
              </div>
            </div>
          </form>
      </div>
      ) : (
        <div className="mt-3">
          <div
            className={`alert ${
              poprawneOdpowiedzi >= 3 ? 'alert-success' : 'alert-warning'
            }`}
            role="alert"
          >
            Wynik: {poprawneOdpowiedzi}/{pytania.length}
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setIndeks(0);
              setWybranaOdpowiedz(null);
              setPoprawneOdpowiedzi(0);
              setCzyZakonczony(false);
            }}
          >
            Od nowa
          </button>
        </div>
      )}
    </div>
  )
}

export default App