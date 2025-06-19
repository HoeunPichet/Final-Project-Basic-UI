"use client"
import React, { useEffect, useRef } from "react"
import QRCode from "qrcode";

type QRCodeCanvasProps = {
  text: string
  showDollarLogo?: boolean
  logoSize?: number
}

export const QRCodeCanvas = ({ 
  text, 
  showDollarLogo = false,
  logoSize = 40
}: QRCodeCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    QRCode.toCanvas(canvasRef.current, text, {
      errorCorrectionLevel: "H", // High error correction allows for logo overlay
      width: 200,
      color: {
        dark: "#000000",
        light: "#ffffff",
      },
    }, function (error) {
      if (error) {
        console.error(error)
        return
      }
      
      console.log("QR Code generated")
      
      // Add dollar sign logo overlay if requested
      if (showDollarLogo && canvasRef.current) {
        addDollarLogo(canvasRef.current, logoSize)
      }
    })
  }, [text, showDollarLogo, logoSize])

  const addDollarLogo = (canvas: HTMLCanvasElement, size: number) => {
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    const radius = size / 2

    // Draw circular background
    ctx.fillStyle = '#000000'
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI)
    ctx.fill()

    // Draw white border
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius - 1, 0, 2 * Math.PI)
    ctx.stroke()

    // Draw dollar sign
    ctx.fillStyle = '#ffffff'
    ctx.font = `bold ${size * 0.6}px Arial`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('$', centerX, centerY)
  }

  return <canvas ref={canvasRef} />
}

// Component that always shows dollar logo (like your image)
export const DollarQRCode = ({ text }: { text: string }) => {
  return (
    <div className="flex flex-col items-center gap-2">
      <QRCodeCanvas text={text} showDollarLogo={true} logoSize={40} />
      <p className="text-sm text-gray-600">QR Code with Dollar Logo</p>
    </div>
  )
}
