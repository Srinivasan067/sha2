const imageModules = import.meta.glob(
  '../assets/**/*.{jpeg,jpg,png,gif,webp,JPEG,JPG,PNG,GIF,WEBP}',
  { eager: true, import: 'default' },
)

function pathToKey(filePath) {
  // Remove the '../assets/' prefix
  const relativePath = filePath.replace('../assets/', '')
  
  // Split the path into parts
  const parts = relativePath.split('/')
  
  // We need at least: projectFolder/subfolder/image
  if (parts.length < 3) return null
  
  const projectFolder = parts[0]
  
  // Skip if this is not a project folder (like hero.png, react.svg, etc.)
  if (projectFolder.includes('.')) return null
  
  // Convert to ID format (lowercase, hyphens instead of spaces)
  const projectId = projectFolder
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/\//g, '-')
    .replace(/\./g, '-')
  
  // Get the full subfolder path (handles nested directories)
  // e.g., "Aug 25/1-8-2025" or "Aug 2025/1-8-2025"
  const subfolderPath = parts.slice(1, parts.length - 1).join('/')
  
  return `${projectId}/${subfolderPath}`
}

function buildGalleryIndex() {
  const index = {}

  for (const [filePath, src] of Object.entries(imageModules)) {
    const key = pathToKey(filePath)
    if (!key) continue

    if (!index[key]) {
      index[key] = []
    }

    index[key].push({
      src,
      alt: filePath.split('/').pop(),
    })
  }

  for (const key of Object.keys(index)) {
    index[key].sort((a, b) => a.alt.localeCompare(b.alt))
  }

  return index
}

export const galleryImages = buildGalleryIndex()

export function getImagesForKey(imageKey) {
  return galleryImages[imageKey] ?? []
}
