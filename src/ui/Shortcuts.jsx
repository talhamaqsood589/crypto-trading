import { useEffect } from 'react'
import { useTrade } from '../engine/TradeContext'

export default function Shortcuts(){
  const {engine} = useTrade()
  useEffect(()=>{
    function onKey(e){
      if(e.altKey && e.key.toLowerCase()==='b'){
        engine.placeOrder({type:'market',side:'buy',amount:0.001})
      }
      if(e.altKey && e.key.toLowerCase()==='s'){
        engine.placeOrder({type:'market',side:'sell',amount:0.001})
      }
    }
    window.addEventListener('keydown', onKey)
    return ()=>window.removeEventListener('keydown', onKey)
  },[engine])
  return null
}
