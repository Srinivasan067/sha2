import FolderTree from './FolderTree'
import './Sidebar.css'

function Sidebar({ isOpen, navigation, selectedId, onSelect, onClose }) {
  return (
    <>
      <div
        className={`sidebar__overlay ${isOpen ? 'sidebar__overlay--visible' : ''}`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />

      <aside
        className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}
        aria-label="Navigation"
        aria-hidden={!isOpen}
      >
        <div className="sidebar__header">
          <h2 className="sidebar__title">Browse</h2>
          <button
            type="button"
            className="sidebar__close"
            onClick={onClose}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <nav className="sidebar__nav">
          <FolderTree
            items={navigation}
            selectedId={selectedId}
            onSelect={(item) => {
              onSelect(item)
              onClose()
            }}
          />
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
