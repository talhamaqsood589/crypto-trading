import React from 'react'

export default function TopBar({theme,setTheme, tab, setTab}){
  return (
    <div className="panel toolbar" style={{justifyContent:'space-between'}}>
      <div style={{display:'flex',gap:12,alignItems:'center'}}>
        <div className="logo">Crypto Dashboard</div>
        <div className="tabs" role="tablist" aria-label="main tabs">
          <button className={"tab "+(tab==='trade'? 'active':'')} onClick={()=>setTab('trade')} role="tab">Trade</button>
          <button className={"tab "+(tab==='chart'? 'active':'')} onClick={()=>setTab('chart')} role="tab">Chart</button>
          <button className={"tab "+(tab==='backtest'? 'active':'')} onClick={()=>setTab('backtest')} role="tab">Backtest</button>
        </div>
      </div>
      <div style={{display:'flex',gap:8,alignItems:'center'}}>
        <div style={{fontSize:12,color:'var(--muted)'}}>Shortcuts: Alt+B buy Alt+S sell</div>
        <button onClick={()=>setTheme(t=>t==='dark'?'light':'dark')} aria-label="toggle theme">{theme==='dark'?'Light':'Dark'}</button>
      </div>
    </div>
  )
}
