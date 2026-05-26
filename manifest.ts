import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Micheladas Rojiblancas POS',
    short_name: 'Rojiblancas',
    description: 'Sistema de Ventas Portátil para Micheladas Rojiblancas',
    start_url: '/ventas',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#dc2626',
    icons: [
      {
        src: 'https://cdn-icons-png.flaticon.com/512/931/931949.png', // Icono temporal de miche/cerveza
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}