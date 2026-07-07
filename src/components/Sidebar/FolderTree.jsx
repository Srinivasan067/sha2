import { useState } from 'react'
import './FolderTree.css'

function FolderTree({ items, selectedId, onSelect }) {
  return (
    <ul className="folder-tree" role="tree">
      {items.map((item) => (
        <FolderTreeNode
          key={item.id}
          item={item}
          selectedId={selectedId}
          onSelect={onSelect}
        />
      ))}
    </ul>
  )
}

function FolderTreeNode({ item, selectedId, onSelect }) {
  const [expanded, setExpanded] = useState(false)
  const hasChildren = Boolean(item.children?.length)
  const isSelected = selectedId === item.id

  if (hasChildren) {
    return (
      <li className="folder-tree__node" role="treeitem" aria-expanded={expanded}>
        <button
          type="button"
          className="folder-tree__folder"
          onClick={() => setExpanded((value) => !value)}
          aria-label={`${expanded ? 'Collapse' : 'Expand'} ${item.label}`}
        >
          <span className={`folder-tree__chevron ${expanded ? 'folder-tree__chevron--open' : ''}`}>
            ▶
          </span>
          <span className="folder-tree__icon" aria-hidden="true">
            📁
          </span>
          <span className="folder-tree__label">{item.label}</span>
        </button>

        {expanded && (
          <ul className="folder-tree__children" role="group">
            {item.children.map((child) => (
              <li key={child.id} className="folder-tree__child" role="none">
                <button
                  type="button"
                  className={`folder-tree__item ${selectedId === child.id ? 'folder-tree__item--selected' : ''}`}
                  onClick={() => onSelect(child)}
                  aria-current={selectedId === child.id ? 'page' : undefined}
                >
                  <span className="folder-tree__icon" aria-hidden="true">
                    🖼
                  </span>
                  <span className="folder-tree__label">{child.label}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </li>
    )
  }

  return (
    <li className="folder-tree__node" role="treeitem">
      <button
        type="button"
        className={`folder-tree__item ${isSelected ? 'folder-tree__item--selected' : ''}`}
        onClick={() => onSelect(item)}
        aria-current={isSelected ? 'page' : undefined}
      >
        <span className="folder-tree__icon" aria-hidden="true">
          🖼
        </span>
        <span className="folder-tree__label">{item.label}</span>
      </button>
    </li>
  )
}

export default FolderTree
