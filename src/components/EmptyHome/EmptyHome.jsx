import './EmptyHome.css'

function EmptyHome() {
  return (
    <section className="empty-home" aria-label="Home">
      <div className="empty-home__content">
        <h1 className="empty-home__title">Welcome SHA Projects</h1>
        <p className="empty-home__subtitle">
          Open the menu and select a folder to view images.
        </p>
      </div>
    </section>
  )
}

export default EmptyHome
