import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [char, setChar] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCharactors();
  }, []);

  const limit = 30;

  const fetchCharactors = async (page) => {
    setLoading(true);
    try {
      const apiUrl = "http://localhost:80/character";
      const result = await axios.get(apiUrl, { params: { page, limit } });
      setChar(result.data.characters);
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  };

  const handleNext = async () => {
    const nextPage = page + 1;
    await fetchCharactors(nextPage);
    setPage(nextPage);
  };

  const handlePrev = async () => {
    if (page > 1) {
      const prevPage = page - 1;
      await fetchCharactors(prevPage);
      setPage(prevPage);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <div className="header-content">
          <img src="logo.png" alt="" className="logo" />
        </div>
      </div>
      {loading ? (
        <div>
          <h1>NowLoading…</h1>
        </div>
      ) : (
        <main>
          <div className="cards-container">
            {char.map((character) => {
              return (
                <div className="card" key={character.id}>
                  <img
                    src={
                      character.images[0] != null
                        ? character.images[0]
                        : "dummy.png"
                    }
                    alt=""
                    className="card-image"
                  />
                  <div className="card-content">
                    <h3 className="card-title">{character.name}</h3>
                    <p className="card-description">
                      {character.debut?.appearsIn ?? "none"}
                    </p>
                    <div className="card-footer">
                      <span className="affiliation">
                        {character.personal?.affiliation ?? "none"}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
            <div className="pager">
              <button
                className="prev"
                onClick={handlePrev}
                disabled={page === 1}
              >
                Previous
              </button>
              <span className="page-number">{page}</span>
              <button
                className="next"
                onClick={handleNext}
                disabled={limit > char.length}
              >
                Next
              </button>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
export default App;
