import { useState } from "react";
import "./App.css";
import Players from "./components/Players";

const menuItems = [
  { icon: "▦", name: "Dashboard" },
  {icon: "⌕", name: "Scouting" },
  {icon: "♙", name: "Jugadores" },
  {icon: "▥", name: "Analytics" },
  {icon: "⇄", name: "Comparador" },
  {icon: "▤", name: "Informes" },
];

const players = [
  {
    name: "Julian Álvarez",
    club: "Atlético de Madrid",
    position: "Delantero",
    age: 26,
    rating: 8.9,
    flag: "🇦🇷",
  },
  {
    name: "Nicolás Paz",
    club: "Como 1907",
    position: "Mediocampista",
    age: 22,
    rating: 8.6,
    flag: "🇦🇷",
  },
  {
    name: "Leandro Paredes",
    club: "Boca Juniors",
    position: "Mediocampista",
    age: 32,
    rating: 8.6,
    flag: "🇦🇷",
  },
];

function App() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  return (
     <div className="app-container">
       <aside className="sidebar">
         <div className="brand">
           <div className="brand-icon">SV</div>
            <div>
               <h2>ScoutVision</h2>
                <span>FOOTBALL INTELLIGENCE</span>
            </div>
         </div>

          <div className="menu-section">
             <p className="menu-title">MENÚ PRINCIPAL</p>

              <nav>
               {menuItems.map((item) => (
              <button
                key={item.name}
                className={`menu-item ${
                  activeMenu === item.name ? "active" : ""
                }`}
                onClick={() => setActiveMenu(item.name)}
              >
                <span className="menu-icon">{item.icon}</span>
                {item.name}
              </button>
            ))}
              </nav>
          </div>

           <div className="sidebar-bottom">
             <div className="user-avatar">LI</div>
              <div>
                 <strong>Scout Admin</strong>
                  <span>Analista</span>
              </div>
           </div>
       </aside>

        <main className="main-content">
           <header className="topbar">
             <div>
               <span className="breadcrumb">ScoutVision /</span>
                <strong>{activeMenu}</strong>
             </div>

              <div className="topbar-right">
                 <span className="status-indicator"></span>
                  <span className="status-text">Sistema activo</span>
                   <div className="top-avatar">LI</div>
              </div>
           </header>

            <section className="dashboard">
              {activeMenu === "Dashboard" ? (
                <>
               <div className="welcome-section">
                 <div>
                   <span className="eyebrow">CENTRO DE ANÁLISIS</span>
                    <h1>Dashboard</h1>
                     <p>
                      Bienvenido a ScoutVision. Toda la información del fútbol,
                      en un solo lugar.
                     </p>
                 </div>

                  <button className="primary-button">
                    + Nuevo informa 
                  </button>
               </div>

                <div className="stats-grid">
                   <div className="stat-card">
                     <div className="stat-top">
                       <span>Jugadores registrados</span>
                        <span className="stat-icon">♙</span>
                     </div>
                      <h2>1,284</h2>
                       <span className="stat-description">Base de datos de jugadores</span>
                      </div>

                       <div className="stat-card">
                         <div className="stat-top">
                           <span>Informes de scouting</span>
                            <span className="stat-icon">▤</span>
                         </div>
                          <h2>156</h2>
                           <span className="stat-description">Evaluaciones realizadas</span>
                       </div>

                        <div className="stat-card">
                           <div className="stat-top">
                             <span>Jugadores observados</span>
                              <span className="stat-icon">◎</span>
                           </div>
                            <h2>48</h2>
                             <span className="stat-description">En lista de seguimiento</span>
                        </div>

                         <div className="stat-card">
                           <div className="stat-top">
                             <span>Equipos registrados</span>
                              <span className="stat-icon">⚽</span>
                           </div>
                            <h2>32</h2>
                             <span className="stat-description">Clubes en la plataforma</span>
                         </div>
                   </div>

                    <div className="content-grid">
                       <section className="panel performance-panel">
                         <div className="panel-header">
                           <div>
                             <h3>Actividad de scouting</h3>
                              <p>Informes generados durante la semana</p>
                           </div>
                            <span className="period-label">Últimos 7 días</span>
                         </div>

                          <div className="chart">
                {[35, 55, 42, 75, 48, 90, 65].map((height, index) => (
                  <div className="chart-column" key={index}>
                    <div className="chart-bar-container">
                      <div
                        className="chart-bar"
                        style={{ height: `${height}%` }}
                      ></div>
                    </div>
                    <span>
                      {["L", "M", "X", "J", "V", "S", "D"][index]}
                    </span>
                  </div>
                ))}
              </div>
            </section>

             <section className="panel positions-panel">
               <div className="panel-header">
                 <div>
                   <h3>Jugadores por posición</h3>
                    <p>Distribución de la base de datos</p>
                 </div>
               </div>

                <div className="position-list">
                   <div>
                     <span>Delanteros</span>
                      <strong>35%</strong>
                   </div>
                    <div className="progress">
                       <span style={{ width: "35%" }}></span>
                    </div>

                     <div>
                       <span>Mediocampista</span>
                        <strong>30%</strong>
                     </div>
                      <div className="progress">
                         <span style={{ widht: "30%" }}></span>
                      </div>

                       <div>
                         <span>Defensores</span>
                          <strong>25%</strong>
                       </div>
                        <div className="progress">
                           <span style={{ widht: "25%" }}></span>
                        </div>

                         <div>
                           <span>Arqueros</span>
                            <strong>10%</strong>
                         </div>
                          <div className="progress">
                             <span style={{ widht: "10%" }}></span>
                          </div>
                      </div>
                   </section>    
                </div>

                 <section className="panel players-panel">
                   <div className="panel-header">
                     <div>
                       <h3>Jugadores destacados</h3>
                        <p>Futbolistas para seguir de cerca</p>
                     </div>
                      <button className="text-button">Ver todos →</button>
                   </div>

                    <div className="table-wrapper">
                       <table>
                         <thead>
                           <tr>
                             <th>JUGADOR</th>
                              <th>CLUB</th>
                               <th>POSICIÓN</th>
                                <th>EDAD</th>
                                 <th>VALORACIÓN</th>
                           </tr>
                         </thead>

                          <tbody>
                            {players.map((player) => (
                               <tr key={player.name}>
                                 <td>
                                   <div className="player-name">
                                     <span className="player-flag">{player.flag}</span>
                                      <strong>{player.name}</strong>
                                   </div>
                                 </td>
                                 <td>{player.club}</td>
                                 <td>{player.position}</td>
                                 <td>{player.age}</td>
                                 <td>
                                  <span className="rating">{player.rating}</span>
                                 </td>
                               </tr>
                            ))}
                          </tbody>
                       </table>
                    </div>
                 </section>

                 <footer className="footer">
                  ScoutVision © 2026  · Football Intelligence Plataform 
                 </footer>
                    </>
              ) : activeMenu === "Jugadores" ? (
                <Players />
              ) : (
                <div className="panel">
                  <h2>{activeMenu}</h2>
                  <p>Esta sección estará disponible próximamente.</p>
                </div>
              )}
            </section>
        </main>
     </div>
  );
}

export default App;