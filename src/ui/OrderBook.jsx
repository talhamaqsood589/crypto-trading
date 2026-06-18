import React, {useMemo, useState, useEffect} from 'react'
import { useTrade } from '../engine/TradeContext'

function Row({price,amount,side}){
  return <div style={{display:'flex',justifyContent:'space-between'}}><div style={{color:side==='buy'?'#3bffa6':'#ff6b6b'}}>{price.toFixed(2)}</div><div>{amount.toFixed(6)}</div></div>
}

export default function OrderBook(){
  const {engine} = useTrade()
  const [tick, setTick] = useState(0)
  useEffect(()=>{const iv=setInterval(()=>setTick(t=>t+1),800);return()=>clearInterval(iv)},[])
  const state = engine.getState()
  const mid = state.candles[state.candles.length-1]?.c||30000
  const bids = Array.from({length:12}).map((_,i)=>({price:mid*(1- (i+1)*0.0005), amount:Math.random()*2}))
  const asks = Array.from({length:12}).map((_,i)=>({price:mid*(1+ (i+1)*0.0005), amount:Math.random()*2}))

  return (
    <div>
      <h4>Order Book</h4>
      <div className="orderbook" role="table" aria-label="order book">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
          <div>
            <div style={{opacity:0.7}}>Bids</div>
            {bids.map((b,idx)=><Row key={idx} {...b} side="buy" />)}
          </div>
          <div>
            <div style={{opacity:0.7}}>Asks</div>
            {asks.map((a,idx)=><Row key={idx} {...a} side="sell" />)}
          </div>
        </div>
      </div>
    </div>
  )
}
