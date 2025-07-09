"use client"
import React, { useEffect, useRef } from "react"
import QRCode from "qrcode";

type QRCodeCanvasProps = {
  text: string
  showDollarLogo?: boolean
  logoSize?: number
  canvasSize?: number // New prop for overall QR code size
  backgroundColor?: string // New prop for background color
  margin?: number // New prop for QR code margin
}

export const QRCodeCanvas = ({ 
  text, 
  showDollarLogo = false,
  logoSize = 40,
  canvasSize = 200, // Default size
  backgroundColor = "#ffffff", // Default background color
  margin = 4 // Default margin
}: QRCodeCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    QRCode.toCanvas(canvasRef.current, text, {
      errorCorrectionLevel: "H",
      width: canvasSize,
      color: {
        dark: "#000000",
        light: backgroundColor,
      },
      margin: margin,
    }, function (error) {
      if (error) {
        console.error(error)
        return
      }
      
      console.log("QR Code generated")
      
      if (showDollarLogo && canvasRef.current) {
        addDollarLogo(canvasRef.current, logoSize)
      }
    })
  }, [text, showDollarLogo, logoSize, canvasSize, backgroundColor, margin])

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

  return <canvas ref={canvasRef} width={canvasSize} height={canvasSize} />
}

export const DollarQRCode = ({ 
  text, 
  canvasSize = 200, 
  logoSize = 40,
  backgroundColor = "#ffffff",
  margin = 4
}: { 
  text: string,
  canvasSize?: number,
  logoSize?: number,
  backgroundColor?: string,
  margin?: number
}) => {
  return (
    <div className="flex flex-col items-center gap-2 shrink-0">
      <QRCodeCanvas 
        text={text} 
        showDollarLogo={true} 
        logoSize={logoSize} 
        canvasSize={canvasSize}
        backgroundColor={backgroundColor}
        margin={margin}
      />
      <p className="text-sm text-gray-600">QR Code with Dollar Logo</p>
    </div>
  )
}