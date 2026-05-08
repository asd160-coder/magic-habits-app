import { useRef } from 'react'
import { compressImage } from '../lib/imageUtils'

export default function ImageUpload({ image, onImageChange, accentRgb = '255,255,255' }) {
  const inputRef = useRef()

  async function handleFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const compressed = await compressImage(file)
    onImageChange(compressed)
    e.target.value = ''
  }

  if (image) {
    return (
      <div className="relative rounded-2xl overflow-hidden">
        <img
          src={image}
          alt="Uploaded work"
          className="w-full object-cover rounded-2xl"
          style={{ maxHeight: 340 }}
        />
        <button
          onClick={() => onImageChange(null)}
          aria-label="Remove image"
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center
                     bg-black/60 backdrop-blur-sm text-white/80 hover:text-white
                     hover:bg-black/80 transition-all text-xl leading-none font-light"
        >
          ×
        </button>
        <button
          onClick={() => inputRef.current.click()}
          className="absolute bottom-2.5 right-2.5 rounded-full px-3 py-1.5 text-[10px] font-black
                     bg-black/60 backdrop-blur-sm text-white/60 hover:text-white transition-all"
        >
          Change
        </button>
        <input ref={inputRef} type="file" accept="image/*" onChange={handleFile} className="sr-only" />
      </div>
    )
  }

  return (
    <div>
      <input ref={inputRef} type="file" accept="image/*" onChange={handleFile} className="sr-only" />
      <button
        onClick={() => inputRef.current.click()}
        className="w-full rounded-2xl border-2 border-dashed px-4 py-6 flex flex-col items-center gap-2
                   hover:opacity-80 active:scale-[0.98] transition-all duration-150"
        style={{ borderColor: `rgba(${accentRgb},0.18)`, background: `rgba(${accentRgb},0.025)` }}
      >
        <span className="text-2xl">📷</span>
        <span className="text-white/35 text-sm font-medium">Upload handwritten work</span>
        <span className="text-white/20 text-xs">Tap to choose a photo or take one</span>
      </button>
    </div>
  )
}
