import styles from "./Home.module.css"

export default function HomePage() {
  return (
    <div className={styles.homePage}>
      <h1>Welcome to Tupy Platform!!!</h1>
      <section className={styles.homeSection}>
        <h2>About the Project</h2>
        <p>
          <code>tupy</code> is a modern geospatial platform for routing and
          location-based services built with FastAPI, PostgreSQL, OSRM, and
          React.
        </p>
        <p>
          It offers interactive maps, route planning, and secure user
          management.
        </p>
        <ul>
          <li>
            <a href="https://github.com/vdyshlevyi/tupy-frontend">
              Tupy Frontend
            </a>
          </li>
          <li>
            <a href="https://github.com/vdyshlevyi/tupy-backend">
              Tupy Backend
            </a>
          </li>
        </ul>
      </section>
    </div>
  )
}
