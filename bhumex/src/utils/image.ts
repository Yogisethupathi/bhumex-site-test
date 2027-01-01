export const image = (name: string) =>
  name.startsWith('/') || /\.\w+$/.test(name)
    ? `${import.meta.env.BASE_URL}${name.replace(/^\//, '')}`
    : `${import.meta.env.BASE_URL}${name}.webp`;
