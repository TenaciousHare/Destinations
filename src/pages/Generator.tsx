import { useState, useEffect } from "react";
import { db } from "../services/firebase";
import { collection, getDocs } from "firebase/firestore";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/useAuth";
import type { Airport, Destination } from "../types";
import { toDestinations } from "../utils/destinations";
import { losoweWartosci } from "../utils/random";
import "../App.css";

const Generator = () => {
  const { currentUser } = useAuth();
  const [destinations, setDestinations] = useState<
    Record<Airport, Destination[]>
  >({
    KTW: [],
    KRK: [],
    LS: [],
  });
  const [selectedAirport, setSelectedAirport] = useState<Airport>("KTW");
  const [abbr, setAbbr] = useState<string[]>([]);
  const [exp, setExp] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "destinations"));
        const data = toDestinations(querySnapshot.docs);
        const ktw = data.filter((d) => d.airport === "KTW");
        const krk = data.filter((d) => d.airport === "KRK");
        const ls = data.filter((d) => d.airport === "LS");
        setDestinations({ KTW: ktw, KRK: krk, LS: ls });
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (!loading) {
      handleGenerate();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, selectedAirport]);

  function handleGenerate() {
    setAbbr(losoweWartosci(destinations[selectedAirport], 20, "abbreviation"));
    setExp(losoweWartosci(destinations[selectedAirport], 20, "expansion"));
  }

  if (loading) {
    return <div className="loading-container">Ładowanie danych z bazy...</div>;
  }

  if (error) {
    return (
      <div className="loading-container">
        <p className="error-message">
          Nie udało się pobrać danych z bazy. Odśwież stronę lub spróbuj
          ponownie później.
        </p>
      </div>
    );
  }

  return (
    <div className="wrapper">
      <div className="controls">
        <select
          // opcje poniżej są wpisane w kodzie, więc wartość to zawsze Airport
          onChange={(e) => setSelectedAirport(e.target.value as Airport)}
          value={selectedAirport}
        >
          <option value="KTW">KTW</option>
          <option value="KRK">KRK</option>
          <option value="LS">LS</option>
        </select>
        <button onClick={() => window.print()}>DRUKUJ</button>
        <button onClick={handleGenerate}>GENERUJ</button>
        {currentUser ? (
          <Link to="/admin">
            <button className="btn-success">Panel Admina</button>
          </Link>
        ) : (
          <Link to="/login">
            <button>Zaloguj się</button>
          </Link>
        )}
      </div>
      <div className="list">
        <div className="page">
          <div className="name">
            <p>Imię: ....................</p>
            <p>Nazwisko: ....................</p>
            <p>Data: ....................</p>
          </div>
          <h2>
            1. Napisz, które destynacje są w strefie Schengen, a które w
            Non-Schengen, oraz rozwiń skróty lotnisk
          </h2>
          <ul>
            {abbr.map((abbrItem, index) => (
              <div key={`${abbrItem}-${index}`}>
                <li>{abbrItem}</li>
                <hr />
              </div>
            ))}
          </ul>
        </div>
        <div className="page">
          <h2>2. Zapisz skróty lotnisk według kodów IATA + Państwo</h2>
          <ul>
            {exp.map((expItem, index) => (
              <div key={`${expItem}-${index}`}>
                <li>{expItem}</li>
                <hr />
              </div>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Generator;
