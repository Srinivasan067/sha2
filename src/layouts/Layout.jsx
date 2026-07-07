import { useState } from 'react'
import HamburgerIcon from '../components/HamburgerIcon/HamburgerIcon'
import Sidebar from '../components/Sidebar/Sidebar'
import EmptyHome from '../components/EmptyHome/EmptyHome'
import ImageGallery from '../components/ImageGallery/ImageGallery'
import { navigation } from '../data/navigation'
import { getImagesForKey } from '../utils/loadImages'
import logoLogin from '../assets/logo_login.png'
import './Layout.css'

function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)

  const images = selectedItem?.imageKey
    ? getImagesForKey(selectedItem.imageKey)
    : []

  return (
    <div className="layout">
      <header className="layout__header">
        <button
          type="button"
          className="layout__menu-button"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open menu"
          aria-expanded={sidebarOpen}
        >
          <HamburgerIcon />
        </button>
        <img src={logoLogin} alt="Logo" className="layout__logo" />
      </header>

      <Sidebar
        isOpen={sidebarOpen}
        navigation={navigation}
        selectedId={selectedItem?.id ?? null}
        onSelect={setSelectedItem}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="layout__main">
        {selectedItem ? (
          <ImageGallery title={selectedItem.label} images={images} />
        ) : (
          <EmptyHome />
        )}
      </main>
    </div>
  )
}

export default Layout
