'use client'

import Image from 'next/image'

export default function TestImages() {
  const images = [
    { src: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1920&q=90&auto=format&fit=crop', alt: 'Film production', title: 'Film Production Hero' },
    { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=85&auto=format&fit=crop', alt: 'Portrait', title: 'Portrait Sample' },
    { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=700&q=85&auto=format&fit=crop', alt: 'Project 1', title: 'Portfolio Project 1' },
    { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=85&auto=format&fit=crop', alt: 'Project 2', title: 'Portfolio Project 2' },
    { src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&q=85&auto=format&fit=crop', alt: 'Project 3', title: 'Portfolio Project 3' },
    { src: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1920&q=85&auto=format&fit=crop', alt: 'Project 4', title: 'Portfolio Project 4' },
    { src: '/logo.png', alt: 'Logo', title: 'Main Logo' },
    { src: '/LOGO Horizontal@3x.png', alt: 'Horizontal Logo', title: 'Horizontal Logo' },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Image Test Page</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image, index) => (
          <div key={index} className="border rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-2">{image.title}</h3>
            <p className="text-sm text-gray-600 mb-4">Path: {image.src}</p>
            <div className="relative w-full h-48 bg-gray-100 rounded">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover rounded"
                onError={() => console.error(`Failed to load image: ${image.src}`)}
                onLoad={() => console.log(`Successfully loaded: ${image.src}`)}
              />
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Direct Image URLs</h2>
        <div className="space-y-2">
          {images.map((image, index) => (
            <div key={index} className="flex items-center gap-4">
              <span className="font-mono text-sm">{image.src}</span>
              <a 
                href={image.src} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Open Direct
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
