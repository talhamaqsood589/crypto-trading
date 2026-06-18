import React, {useRef, useState, useEffect, useCallback, useMemo} from 'react'

export default function VirtualList({items, itemHeight=28, height=300, renderItem}){
  const [scrollTop,setScrollTop] = useState(0)
  const containerRef = useRef()
  const totalHeight = items.length * itemHeight
  const startIndex = Math.floor(scrollTop / itemHeight)
  const visibleCount = Math.ceil(height / itemHeight) + 2
  const visible = items.slice(startIndex, startIndex+visibleCount)

  useEffect(()=>{
    const el = containerRef.current
    if(!el) return
    const onScroll = ()=>setScrollTop(el.scrollTop)
    el.addEventListener('scroll', onScroll)
    return ()=>el.removeEventListener('scroll', onScroll)
  },[])

  return (
    <div ref={containerRef} style={{height,overflow:'auto',position:'relative'}}>
      <div style={{height:totalHeight, position:'relative'}}>
        <div style={{position:'absolute',top:startIndex*itemHeight,left:0,right:0}}>
          {visible.map((it,idx)=>
            <div key={startIndex+idx} style={{height:itemHeight,display:'flex',alignItems:'center'}}>
              {renderItem(it, startIndex+idx)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
