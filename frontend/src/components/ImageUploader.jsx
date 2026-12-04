import { useEffect, useRef, useState } from 'react'
import { AlertCircle, FolderOpen, Loader2, RefreshCw, Trash2 } from 'lucide-react'
import UploadIllustration from './illustrations/UploadIllustration.jsx'
import { validateImage } from '../utils/validateImage.js'
import { formatBytes } from '../utils/format.js'

// Controlled component: `value` is { file, format, width, height } or null.
export default function ImageUploader({ value, onChange, disabled = false }) {
  const inputRef = useRef(null)
  const latestPick = useRef(0)
  const [dragging, setDragging] = useState(false)
  const [checking, setChecking] = useState(false)
  const [error, setError] = useState('')
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    if (!value) return setPreview(null)
    const url = URL.createObjectURL(value.file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [value])

  // Stop the browser from opening a file that is dropped just outside the box.
  useEffect(() => {
    const block = (e) => e.preventDefault()
    window.addEventListener('dragover', block)
    window.addEventListener('drop', block)
    return () => {
      window.removeEventListener('dragover', block)
      window.removeEventListener('drop', block)
    }
  }, [])

  async function handleFiles(files) {
    if (disabled || !files?.length) return
    if (files.length > 1) return setError('Please choose one image at a time.')
    // Keep our own reference: the browser empties `files` when the input is reset.
    const file = files[0]
    const pick = ++latestPick.current
    setError('')
    setChecking(true)
    const result = await validateImage(file)
    if (pick !== latestPick.current) return // a newer file was chosen meanwhile
    setChecking(false)
    if (result.error) return setError(result.error) // keeps any previous valid image
    onChange({ file, ...result })
  }

  const dropProps = {
    onDragOver: (e) => { e.preventDefault(); if (!disabled) setDragging(true) },
    onDragLeave: (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setDragging(false) },
    onDrop: (e) => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files) },
  }
  const browse = () => inputRef.current.click()

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => { handleFiles(e.target.files); e.target.value = '' }}
      />
      <div
        {...dropProps}
        className={`rounded-2xl border-2 border-dashed p-6 transition-colors ${dragging ? 'border-forest bg-mint' : 'border-sage bg-white'}`}
      >
        {!value ? (
          <div className="flex flex-col items-center gap-3 py-4 text-center">
            <UploadIllustration className="w-36" />
            <p className="text-lg font-semibold text-forest">Drag and drop an image here</p>
            <p className="text-sm text-muted">PNG, JPG, JPEG or WebP · up to 10 MB</p>
            <button type="button" onClick={browse} disabled={disabled || checking} className="btn-secondary">
              {checking ? <Loader2 className="size-4 animate-spin" /> : <FolderOpen className="size-4" />}
              {checking ? 'Checking file…' : 'Browse files'}
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
            {preview && (
              <img src={preview} alt="Preview of the selected file" className="max-h-72 w-full rounded-xl bg-page object-contain" />
            )}
            <div className="flex flex-col justify-center">
              <dl className="space-y-3 text-sm">
                {[
                  ['File name', value.file.name],
                  ['Size', formatBytes(value.file.size)],
                  ['Format', value.format],
                  ['Dimensions', `${value.width} × ${value.height} px`],
                ].map(([label, text]) => (
                  <div key={label}>
                    <dt className="text-muted">{label}</dt>
                    <dd className="break-all font-semibold">{text}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex flex-wrap gap-3">
                <button type="button" onClick={browse} disabled={disabled} className="btn-secondary">
                  <RefreshCw className="size-4" /> Replace
                </button>
                <button type="button" onClick={() => { latestPick.current++; setChecking(false); setError(''); onChange(null) }} disabled={disabled} className="btn-secondary">
                  <Trash2 className="size-4" /> Remove
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-3 flex items-center gap-2 text-sm font-medium text-[#8F3527]">
          <AlertCircle className="size-4 shrink-0" /> {error}
        </p>
      )}
    </div>
  )
}
