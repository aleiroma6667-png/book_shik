export default function manifest() {
  return {
    name: 'Кітап сөресі', short_name: 'Кітаптар', lang: 'kk',
    start_url: '/', display: 'standalone',
    background_color: '#eef2ef', theme_color: '#17392f',
    icons: [192, 512].map((s) => ({ src: `/icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png' })),
  };
}
