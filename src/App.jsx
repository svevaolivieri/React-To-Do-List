import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [lista, setLista] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);      

  const [nuovaAttivita, setAttivita] = useState()

  useEffect(() => {
    const caricaLista = async () => {
      try {
        const datiSalvati = localStorage.getItem("datiTodoList");
        if (datiSalvati) {
          setLista(JSON.parse(datiSalvati))
          setLoading(false);
        } else {
          const fetchDati = await fetch(
            `https://jsonplaceholder.typicode.com/todos?userId=1`
          )
          if (!fetchDati.ok) throw new Error(`HTTP error ${fetchDati.status}`);
          const data = await fetchDati.json();
          console.log(data);
          setLista(data);
          setLoading(false);
        }
      } catch (error) {
        setError(error.message);
        setLoading(false)

      }

    }
    caricaLista()

  },
    [] 
  );

  useEffect(() => {
    if (!loading && !error)
      localStorage.setItem("datiTodoList", JSON.stringify(lista));
  }, [lista, loading, error]);

  const aggiungiElemento = () => {
    if (nuovaAttivita.trim() !== "") {
      const nuovaAttivitaAggiunta = {
        id: Date.now(), 
        title: nuovaAttivita,
        completed: false
      };

      setLista([...lista, nuovaAttivitaAggiunta]);

      setAttivita("");
    }

  };

  const gestisciInvio = (e) => {
    if (e.key === "Enter") aggiungiElemento()
  }

  const rimuoviElemento = (id) => {
    const listaFiltrata = lista.filter(item => item.id !== id);
    setLista(listaFiltrata);
  };

  const toggleCompletato = (id) => {
    const listaAggiornata = lista.map(item => {
      if (item.id === id) {
        return { ...item, completed: !item.completed };
      }
      return item; 
    });
    setLista(listaAggiornata);
  };


const totaleAttivita = lista.length;
const attivitaCompletate = lista.filter(item => item.completed).length;


  return (
    <>
      <div className="container">
        <h1>To-Do List</h1>
        
        <div className="totale-attivita">
        <p>Totale: <strong>{totaleAttivita}</strong></p>
        <p>Completate: <strong>{attivitaCompletate}</strong> di {totaleAttivita}</p>
      </div>

        <input
          type="text"
          value={nuovaAttivita || ""}
          onChange={(e) => setAttivita(e.target.value)}
          onKeyDown={gestisciInvio}
          placeholder="Scrivi e premi Invio..."
        />
        {loading ? <p>Caricamento...</p> : null}
        <ul>
          {lista.map((item) => (
            <li key={item.id}>
              <span
                onClick={() => toggleCompletato(item.id)}
                className={item.completed ? 'completato' : 'nonCompletato'}
              >
                {item.title}
              </span>
              <button
                onClick={() => rimuoviElemento(item.id)}
                className="btn-elimina"
                title="Elimina attività"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="red" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                  <line x1="10" y1="11" x2="10" y2="17"></line>
                  <line x1="14" y1="11" x2="14" y2="17"></line>
                </svg>
              </button>
            </li>
          ))}
        </ul>
      </div>


    </>
  )


}

export default App




