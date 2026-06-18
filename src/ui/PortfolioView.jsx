import React, {useState} from 'react'
import { useTrade } from '../engine/TradeContext'

export default function PortfolioView(){
  const {engine} = useTrade()
  const s = engine.getState()
  return (
    <div>
      <h4>Portfolio</h4>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
        <div className="panel">
          <div>USD</div>
          <div style={{fontSize:18,fontWeight:700}}>${s.balances.USD.toFixed(2)}</div>
        </div>
        <div className="panel">
          <div>BTC</div>
          <div style={{fontSize:18,fontWeight:700}}>{s.balances.BTC.toFixed(6)}</div>
        </div>
      </div>
      <hr />
      <div>
        <button onClick={()=>{engine.placeOrder({type:'market',side:'buy',amount:0.001})}}>Buy 0.001 BTC (Market)</button>
        <button onClick={()=>{engine.placeOrder({type:'market',side:'sell',amount:0.001})}}>Sell 0.001 BTC (Market)</button>
      </div>
    </div>
  )
}
