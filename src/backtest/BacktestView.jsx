import React, {useState} from 'react'
import { runMACrossover } from './backtestEngine'
import { useTrade } from '../engine/TradeContext'

export default function BacktestView(){
  const {engine} = useTrade()
  const candles = engine.getState().candles
  const [short,setShort] = useState(10)
  const [long,setLong] = useState(30)
  const [res,setRes] = useState(null)

  function run(){
    const r = runMACrossover({candles, short:parseInt(short,10), long:parseInt(long,10), initialCap:10000})
    setRes(r)
  }

  return (
    <div>
      <h3>Backtest — Moving Average Crossover</h3>
      <div style={{display:'flex',gap:8,alignItems:'center'}}>
        <label>Short<input value={short} onChange={e=>setShort(e.target.value)} /></label>
        <label>Long<input value={long} onChange={e=>setLong(e.target.value)} /></label>
        <button onClick={run}>Run</button>
      </div>
      {res && (
        <div style={{marginTop:12}}>
          <div>Final Equity: {res.final.equity.toFixed(2)}</div>
          <div>Trades: {res.trades.length}</div>
        </div>
      )}
    </div>
  )
}
