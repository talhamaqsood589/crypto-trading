import { useState, useEffect, useCallback } from 'react'

// Simple encrypted localStorage using JSON + btoa for demo purposes
const prefix = 'cd_' // crypto dashboard

function encrypt(str){
  return btoa(unescape(encodeURIComponent(str)))
}
function decrypt(str){
  try{return decodeURIComponent(escape(atob(str)))}catch(e){return null}
}

export function usePersistentStore(key, initial){
  const k = prefix+key
  const [val, setVal] = useState(()=>{
    try{
      const raw = localStorage.getItem(k)
      if(raw){
        const d=decrypt(raw)
        return JSON.parse(d)
      }
    }catch(e){}
    return initial
  })

  useEffect(()=>{
    try{
      if(val===null||val===undefined) localStorage.removeItem(k)
      else localStorage.setItem(k, encrypt(JSON.stringify(val)))
    }catch(e){}
  },[k,val])

  const setter = useCallback((v)=>{setVal(v)},[])
  return [val, setter]
}
