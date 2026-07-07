// Convert folder name to ID format (lowercase, hyphens instead of spaces)
function folderToId(folderName) {
  return folderName
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/\//g, '-')
    .replace(/\./g, '-')
}

// Generate navigation structure from assets folder
export function generateNavigation() {
  const navigation = []
  const projectFolders = new Set()

  // Use glob to find all images in the assets folder
  // This will help us discover the folder structure
  const imageModules = import.meta.glob(
    '../assets/**/*.{jpeg,jpg,png,gif,webp,JPEG,JPG,PNG,GIF,WEBP}',
    { eager: false },
  )

  // Extract project folders and their subfolders from image paths
  for (const filePath of Object.keys(imageModules)) {
    // Remove the '../assets/' prefix
    const relativePath = filePath.replace('../assets/', '')
    
    // Split the path into parts
    const parts = relativePath.split('/')
    
    if (parts.length >= 2) {
      const projectFolder = parts[0]
      
      // Skip if this is not a project folder (like hero.png, react.svg, etc.)
      if (projectFolder.includes('.')) continue
      
      projectFolders.add(projectFolder)
    }
  }

  // Build navigation structure
  for (const projectFolder of projectFolders) {
    const projectId = folderToId(projectFolder)
    const subfolderPaths = new Set()

    // Find all subfolder paths for this project
    for (const filePath of Object.keys(imageModules)) {
      const relativePath = filePath.replace('../assets/', '')
      const parts = relativePath.split('/')
      
      if (parts[0] === projectFolder && parts.length >= 3) {
        // Get the full path from project folder to the image's parent directory
        // e.g., "Aug 25/1-8-2025" or "Aug 2025/1-8-2025"
        const subfolderPath = parts.slice(1, parts.length - 1).join('/')
        subfolderPaths.add(subfolderPath)
      }
    }

    if (subfolderPaths.size > 0) {
      navigation.push({
        id: projectId,
        label: projectFolder,
        children: Array.from(subfolderPaths).map((subfolderPath) => ({
          id: `${projectId}-${folderToId(subfolderPath)}`,
          label: subfolderPath,
          imageKey: `${projectId}/${subfolderPath}`,
        })),
      })
    }
  }

  // Sort navigation alphabetically
  navigation.sort((a, b) => a.label.localeCompare(b.label))
  
  // Sort children alphabetically within each project
  for (const project of navigation) {
    project.children.sort((a, b) => a.label.localeCompare(b.label))
  }

  return navigation
}
