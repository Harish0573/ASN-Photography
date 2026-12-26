const files = import.meta.env
  ? import.meta.glob<string>('../asn-originals/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}', {
      eager: true,
      query: '?url',
      import: 'default',
    })
  : {};
export const originals = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop()!.split('.')[0].toLowerCase(), url]),
);
