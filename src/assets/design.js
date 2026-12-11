const assets = import.meta.glob('./figma/*', { eager: true, import: 'default', query: '?url' })

export const designAsset = (name) => assets['./figma/' + name]
