import React, {useEffect, useRef, useState, useMemo} from 'react'
import { useTrade } from '../engine/TradeContext'

function drawCandles(canvas, candles){
  const dpr = window.devicePixelRatio||1
  const w = canvas.clientWidth
  const h = canvas.clientHeight
  canvas.width = w*dpr
  canvas.height = h*dpr
  const ctx = canvas.getContext('2d')
  ctx.scale(dpr,dpr)
  ctx.clearRect(0,0,w,h)
  if(!candles.length) return
  const max = Math.max(...candles.map(c=>c.h))
  const min = Math.min(...candles.map(c=>c.l))
  const pad = (max-min)*0.05
  const top = max+pad
  const bottom = min-pad
  const range = top-bottom
  const candleW = w / candles.length
  for(let i=0;i<candles.length;i++){
    const c = candles[i]
    const x = i*candleW
    const yOpen = (top - c.o)/range*h
    const yClose = (top - c.c)/range*h
    const yHigh = (top - c.h)/range*h
    const yLow = (top - c.l)/range*h
    const isUp = c.c>=c.o
    ctx.strokeStyle = isUp? '#3bffa6':'#ff6b6b'
    ctx.fillStyle = ctx.strokeStyle
    // wick
    ctx.beginPath();ctx.moveTo(x+candleW/2,yHigh);ctx.lineTo(x+candleW/2,yLow);ctx.stroke();
    // body
    const bw = Math.max(1,candleW*0.6)
    const by = Math.min(yOpen,yClose)
    const bh = Math.max(1,Math.abs(yClose-yOpen))
    ctx.fillRect(x+(candleW-bw)/2,by,bw,bh)
  }
}

export default function ChartView(){
  const {engine} = useTrade()
  const canvasRef = useRef()
  const [tick, setTick] = useState(0)
  useEffect(()=>{
    const iv = setInterval(()=>setTick(t=>t+1),600)
    return ()=>clearInterval(iv)
  },[])
  const candles = engine.getState().candles
  useEffect(()=>{
    const c = canvasRef.current
    if(c) drawCandles(c,candles.slice(-150))
  },[tick,candles.length])

  return (
    <div className="chartWrap panel">
      <canvas ref={canvasRef} className="chart-canvas" role="img" aria-label="candlestick chart"></canvas>
    </div>
  )
}
