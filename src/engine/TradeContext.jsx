import React, {createContext, useContext, useEffect, useMemo, useState, useRef} from 'react'
import { makeEngine } from './tradingEngine'
import { usePersistentStore } from '../hooks/usePersistentStore'

const TradeContext = createContext(null)

export function TradeProvider({children}){
  const [stateSaved, setStateSaved] = usePersistentStore('trade_state', null)
  const engineRef = useRef()
  if(!engineRef.current){
    engineRef.current = makeEngine({onUpdate: ()=>{/*noop*/}, initial: stateSaved})
  }
  useEffect(()=>{
    const id = setInterval(()=>{
      engineRef.current.step()
    }, 500)
    return ()=>clearInterval(id)
  },[])

  // persist periodically
  useEffect(()=>{
    const int = setInterval(()=>{
      try{setStateSaved(engineRef.current.serialize())}catch(e){}
    },2000)
    return ()=>clearInterval(int)
  },[setStateSaved])

  const api = useMemo(()=>({
    engine: engineRef.current
  }),[])

  return <TradeContext.Provider value={api}>{children}</TradeContext.Provider>
}

export const useTrade = ()=>useContext(TradeContext)
