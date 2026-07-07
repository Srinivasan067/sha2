import './ImageGallery.css'

function ImageGallery({ title, images }) {
  if (!images.length) {
    return (
      <section className="image-gallery image-gallery--empty" aria-label={title}>
        <header className="image-gallery__header">
          <h1 className="image-gallery__title">{title}</h1>
        </header>
        <p className="image-gallery__empty-message">No images found in this folder.</p>
      </section>
    )
  }

  return (
    <section className="image-gallery" aria-label={title}>
      <header className="image-gallery__header">
        <h1 className="image-gallery__title">{title}</h1>
        <p className="image-gallery__count">
          {images.length} {images.length === 1 ? 'image' : 'images'}
        </p>
      </header>

      <div className="image-gallery__grid">
        {images.map((image) => (
          <figure key={image.src} className="image-gallery__item">
            <img
              src={image.src}
              alt={image.alt}
              className="image-gallery__image"
              loading="lazy"
            />
          </figure>
        ))}
      </div>
    </section>
  )
}

export default ImageGallery
