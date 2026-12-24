import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, Camera, Flashlight, ImagePlus, QrCode, RotateCcw, UserRound } from 'lucide-react'
import QrScanner from 'qr-scanner'
import { useNavigate } from 'react-router-dom'
import { parseQrPayload } from '../utils/qr'

export default function ScanQR() {
  const videoRef = useRef(null)
  const scannerRef = useRef(null)
  const fileInputRef = useRef(null)
  const navigate = useNavigate()
  const [cameraError, setCameraError] = useState('')
  const [flashOn, setFlashOn] = useState(false)
  const [scanBusy, setScanBusy] = useState(false)

  const openPayment = useCallback((payload) => {
    let recipient
    try {
      recipient = parseQrPayload(payload)
    } catch (error) {
      setCameraError(error.message)
      return
    }

    scannerRef.current?.stop()
    navigate('/payment/confirm', {
      state: {
        attempt: {
          ...recipient,
          amount: Number(recipient.amount) || '',
          message: '',
        },
      },
    })
  }, [navigate])

  useEffect(() => {
    if (!videoRef.current) return undefined

    const scanner = new QrScanner(
      videoRef.current,
      (result) => openPayment(result.data),
      {
        preferredCamera: 'environment',
        maxScansPerSecond: 8,
        returnDetailedScanResult: true,
        highlightScanRegion: false,
        highlightCodeOutline: false,
      },
    )
    scannerRef.current = scanner
    setCameraError('Waiting for camera permission…')
    const startupTimer = window.setTimeout(() => {
      setCameraError('Camera permission is still unavailable. Allow camera access or upload a QR image instead.')
    }, 10000)
    scanner.start().then(() => {
      window.clearTimeout(startupTimer)
      setCameraError('')
    }).catch((error) => {
      window.clearTimeout(startupTimer)
      setCameraError(
        error?.name === 'NotAllowedError'
          ? 'Camera permission is needed to scan. Allow camera access or upload a QR image instead.'
          : error?.name === 'NotFoundError'
            ? 'No camera was found on this device. Upload a QR image to continue.'
            : error?.message || 'The camera could not be started. You can upload a QR image instead.',
      )
    })

    return () => {
      window.clearTimeout(startupTimer)
      scanner.destroy()
      scannerRef.current = null
    }
  }, [openPayment])

  async function toggleFlash() {
    const scanner = scannerRef.current
    if (!scanner) return

    try {
      if (flashOn) {
        await scanner.turnFlashOff()
        setFlashOn(false)
      } else {
        await scanner.turnFlashOn()
        setFlashOn(true)
      }
    } catch {
      setCameraError('Torch is not available on this camera.')
    }
  }

  async function readImage(event) {
    const file = event.target.files?.[0]
    if (!file) return

    setScanBusy(true)
    setCameraError('')
    try {
      const result = await QrScanner.scanImage(file, { returnDetailedScanResult: true })
      openPayment(result.data)
    } catch {
      setCameraError('No readable QR code was found in that image. Try another image with a clear QR code.')
    } finally {
      setScanBusy(false)
      event.target.value = ''
    }
  }

  return (
    <div className="scanner-page">
      <video aria-label="Live camera preview for QR scanning" className="scanner-video" muted playsInline ref={videoRef} />
      <div aria-hidden="true" className="scanner-vignette" />
      <header className="scanner-toolbar">
        <button aria-label="Go back" className="scanner-icon-button" onClick={() => navigate(-1)} type="button">
          <ArrowLeft size={22} />
        </button>
        <div className="scanner-toolbar-actions">
          <button
            aria-label={flashOn ? 'Turn flashlight off' : 'Turn flashlight on'}
            className={`scanner-icon-button${flashOn ? ' is-on' : ''}`}
            onClick={toggleFlash}
            type="button"
          >
            <Flashlight size={20} />
          </button>
          <button aria-label="Show my QR code" className="scanner-icon-button" onClick={() => navigate('/profile')} type="button">
            <QrCode size={20} />
          </button>
        </div>
      </header>

      <main className="scanner-main">
        <span className="scanner-title"><Camera size={17} /> Scan any QR code</span>
        <div className="scanner-window" aria-label="QR scanning area">
          <span className="scanner-corner corner-top-left" />
          <span className="scanner-corner corner-top-right" />
          <span className="scanner-corner corner-bottom-left" />
          <span className="scanner-corner corner-bottom-right" />
          <span className="scanner-line" />
          <span className="scanner-center-mark"><QrCode size={37} /></span>
        </div>
        <p className="scanner-hint">Align the QR code inside the frame</p>
        {cameraError && <p className="scanner-error" role="alert">{cameraError}</p>}
      </main>

      <footer className="scanner-footer">
        <button
          className="gallery-button"
          disabled={scanBusy}
          onClick={() => fileInputRef.current?.click()}
          type="button"
        >
          {scanBusy ? <span className="spinner" /> : <ImagePlus size={17} />}
          {scanBusy ? 'Reading image…' : 'Upload from gallery'}
        </button>
        <input
          accept="image/*"
          aria-label="Upload an image containing a QR code"
          className="visually-hidden"
          onChange={readImage}
          ref={fileInputRef}
          type="file"
        />
        <span className="scanner-trusted"><UserRound size={13} /> Google Pay · PhonePe · Paytm · UPI</span>
        <button className="scanner-switch" onClick={() => scannerRef.current?.start().catch((error) => setCameraError(error.message))} type="button">
          <RotateCcw size={14} /> Restart camera
        </button>
      </footer>
    </div>
  )
}
