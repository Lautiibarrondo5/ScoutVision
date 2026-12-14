import { useState } from "react";
import "./Players.css";

const initialPlayers = [
    {
        id: 1,
        name: "Julián Álvarez",
        club: "Atlético de Madrid",
        position: "Delantero",
        age: 26,
        nationality: "Argentina",
        rating: 8.9,
    },
    {
        id: 2,
    name: "Nicolás Paz",
    club: "Como 1907",
    position: "Mediocampista",
    age: 22,
    nationality: "Argentina",
    rating: 8.6,
  },
  {
    id: 3,
    name: "Leandro Paredes",
    club: "Boca Juniors",
    position: "Mediocampista",
    age: 32,
    nationality: "Argentina",
    rating: 8.6,
  },
  {
    id: 4,
    name: "Cristian Romero",
    club: "Tottenham",
    position: "Defensor",
    age: 28,
    nationality: "Argentina",
    rating: 8.8,
  },    
];

function Players() {
    const [players, setPlayers] = useState(initialPlayers);
    const [search, setSearch] = useState("");
    const [positionFilter, setPositionFilter] = useState("Todas");
    const [showForm, setShowForm] = useState(false);

    const [newPlayer, setNewPlayer] = useState({
        name: "",
        club: "",
        position: "Delantero",
        age: "",
        nationality: "",
        rating: "7",
    });

    const filteredPlayers = players.filter((player) => {
        const matchesSearch = 
           player.name.toLowerCase().includes(search.toLowerCase()) ||
           player.club.toLowerCase().includes(search.toLowerCase());

           const matchesPosition = 
             positionFilter === "Todas" ||
             player.position === positionFilter;

             return matchesSearch && matchesPosition;
    });

    const handleChange = (event) => {
        setNewPlayer({
            ...newPlayer,
            [event.target.name]: event.target.value, 
        });
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (
            !newPlayer.name.trim() ||
            !newPlayer.club.trim() ||
            !newPlayer.nationality.trim() ||
            !newPlayer.age 
        ) {
            return;
        }

        const player = {
            ...newPlayer,
            id: Date.now(),
            age: Number(newPlayer.age),
            rating: Number(newPlayer.rating),
        };

        setPlayers([...players, player]);

        setNewPlayer({
            name: "",
            club: "",
            position: "Delantero",
            age: "",
            nationality: "",
            rating: "7",
        });
        
        setShowForm(false);
    };

    return (
        <section className="players-page">
            <div className="players-heading">
                <div>
                    <span className="eyebrow">BASE DE DATOS</span>
                    <h1>Jugadores</h1>
                    <p>Gestioná y analizá futbolistas para tu scouting.</p>
                </div>

                <button
                    className="primary-button"
                    onClick={() => setShowForm(!showForm)}
                    >
                        + Nuevo jugador 
                    </button>
            </div>

            <div className="players-summary">
                <div className="stat-card">
                    <span>Jugadores registrados</span>
                    <h2>{players.length}</h2>
                </div>

                <div className="stat-card">
                    <span>Delanteros</span>
                    <h2>
                        {players.filter((p) => p.position === "Delantero").lenght}
                    </h2>
                </div>

                <div className="stat-card">
                    <span>Mediocampistas</span>
                    <h2>
                        {players.filter((p) => p.position === "Mediocampista").length}
                    </h2>
                </div>

                <div className="stat-card">
                    <span>Defensores</span>
                    <h2>
                        {players.filter((p) => p.position === "Defensor").length}
                    </h2>
                </div>
            </div>

            {showForm && (
                <form className="player-form" onSubmit={handleSubmit}>
                    <h3>Registrar futbolista</h3>

                    <div className="form-grid">
                        <input 
                           name="name"
                           placeholder="Nombre completo"
                           value={newPlayer.name}
                           onChange={handleChange}
                           required
                           />

                        <input 
                           name="club"
                           placeholder="Club"
                           value={newPlayer.club}
                           onChange={handleChange}
                           required
                           />

                        <input 
                           name="nationality"
                           placeholder="Nacionalidad"
                           value={newPlayer.nationality}
                           onChange={handleChange}
                           required
                           />

                        <input 
                           name="age"
                           type="number"
                           placeholder="Edad"
                           min= "15"
                           max= "50"
                           value={newPlayer.age}
                           onChange={handleChange}
                           required
                           />

                           <select
                              name="position"
                              value={newPlayer.position}
                              onChange={handleChange}
                            >
                                <option>Delantero</option>
                                <option>Mediocampista</option>
                                <option>Defensor</option>
                                <option>Arquero</option>
                           </select>

                           <select
                              name="rating"
                              value={newPlayer.rating}
                              onChange={handleChange}
                            >
                                <option value="6">6.0</option>
                                <option value="7">7.0</option>
                                <option value="8">8.0</option>
                                <option value="9">9.0</option>
                                <option value="10">10.0</option>
                           </select>
                    </div>

                    <div className="form-actions">
                        <button type="button" className="cancel-button" onClick={() => setShowForm(false)}>
                             Cancelar 
                        </button>
                        <button type="submit" className="primary-botton">
                            Guardar jugador 
                        </button>
                    </div>
                </form>
            )}

            <div className="players-toolbar">
                <input 
                    type="text"
                    placeholder="Buscar por jugador o club..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />

                <select
                   value={positionFilter}
                   onChange={(event) => setPositionFilter(event.target.value)}
                >
                    <option>Todas</option>
                    <option>Delantero</option>
                    <option>Mediocampista</option>
                    <option>Defensor</option>
                    <option>Arquero</option>
                </select>
            </div>

            <section className="panel players-panel">
                <div className="panel-header">
                    <div>
                        <h3>Listado de futbolistas</h3>
                        <p>{filteredPlayers.length} Jugadores encontrados</p>
                    </div>
                </div>

                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>JUGADOR</th>
                                <th>CLUB</th>
                                <th>POSICIÓN</th>
                                <th>EDAD</th>
                                <th>NACIONALIDAD</th>
                                <th>VALORACIÓN</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredPlayers.map((player) => (
                                <tr key={player.id}>
                                    <td>
                                        <strong className="player-name-text">
                                            {player.name}
                                        </strong>
                                    </td>
                                    <td>{player.club}</td>
                                    <td>{player.position}</td>
                                    <td>{player.age}</td>
                                    <td>{player.nationality}</td>
                                    <td>
                                        <span className="rating">{player.rating.toFixed(1)}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredPlayers.length === 0 && (
                        <p className="empty-players">
                            No se encontraron jugadores.
                        </p>
                    )}
                </div>
            </section>
        </section>
    );
}

export default Players;