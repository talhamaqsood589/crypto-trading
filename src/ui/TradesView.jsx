import React, {useEffect, useState, useCallback} from 'react'
import { useTrade } from '../engine/TradeContext'
import VirtualList from './VirtualList'

export default function TradesView(){
  const {engine} = useTrade()
  const [tick,setTick] = useState(0)
  useEffect(()=>{const iv=setInterval(()=>setTick(t=>t+1),900);return()=>clearInterval(iv)},[])
  const trades = engine.getState().trades.slice().reverse()
  const renderItem = useCallback((t)=>{
    return (
      <div style={{display:'flex',justifyContent:'space-between',padding:'4px 0'}}>
        <div style={{color:t.side==='buy'? '#3bffa6':'#ff6b6b'}}>{t.side}</div>
        <div>{t.amount.toFixed(6)}</div>
        <div>{t.price.toFixed(2)}</div>
      </div>
    )
  },[])

  return (
    <div>
      <h4>Trade History</h4>
      <VirtualList items={trades} itemHeight={28} height={160} renderItem={(it)=>renderItem(it)} />
    </div>
  )
}
