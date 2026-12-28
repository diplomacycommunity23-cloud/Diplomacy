// Web-sized copies of the originals in src/Assets.
const files = import.meta.glob('./media/photos/*.webp', { eager: true, query: '?url', import: 'default' })
const oath = import.meta.glob('./media/oath/*.webp', { eager: true, query: '?url', import: 'default' })

export const photo = (name) => files[`./media/photos/${name}.webp`]
export const photoSmall = (name) => files[`./media/photos/${name}-s.webp`]
export const handshakes = Object.keys(oath).sort().map((key) => oath[key])
