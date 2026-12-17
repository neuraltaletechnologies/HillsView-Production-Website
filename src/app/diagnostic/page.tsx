'use client'

export default function ImageDiagnostic() {
  const testUrls = [
    'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1920&q=90&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=85&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1519741497674-611481863552?w=700&q=85&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&q=85&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1920&q=85&auto=format&fit=crop',
  ]

  const handleImageLoad = (url: string) => {
    console.log(`✅ Image loaded: ${url}`)
  }

  const handleImageError = (url: string) => {
    console.log(`❌ Image failed: ${url}`)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Image Loading Diagnostic</h1>
      
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">External Image Access Test</h2>
        <div className="grid gap-4">
          {testUrls.map((url) => (
            <div key={url} className="border rounded p-4">
              <p className="mb-2 font-mono text-sm">{url}</p>
              <div className="flex gap-4">
                <a 
                  href={url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Open Direct
                </a>
                <img 
                  src={url} 
                  alt="Test" 
                  style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                  onLoad={() => handleImageLoad(url)}
                  onError={() => handleImageError(url)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Browser Check</h2>
        <p className="text-sm text-gray-600">
          Check the browser console for image load results. 
          Also test the direct URLs above.
        </p>
      </div>
    </div>
  )
}
