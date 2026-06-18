import React, { Suspense, useState, useEffect, lazy } from 'react'
import { TradeProvider } from './engine/TradeContext'
import TopBar from './ui/TopBar'
import ChartView from './ui/ChartView'
import OrderBook from './ui/OrderBook'
import TradesView from './ui/TradesView'
import PortfolioView from './ui/PortfolioView'
import ErrorBoundary from './ui/ErrorBoundary'
const BacktestView = lazy(()=>import('./backtest/BacktestView'))
import './App.css'
import Shortcuts from './ui/Shortcuts'

export default function App(){
  const [theme, setTheme] = useState('dark')
  const [tab, setTab] = useState('trade')
  useEffect(()=>{
    document.documentElement.classList.toggle('light', theme==='light')
  },[theme])

  return (
    <TradeProvider>
      <div className="app">
        <Shortcuts />
        <div className="left">
          <TopBar theme={theme} setTheme={setTheme} tab={tab} setTab={setTab} />
          <ErrorBoundary>
          <div className="panel">
              <Suspense fallback={<div>Loading chart...</div>}>
                {tab==='trade' && <ChartView />}
                {tab==='backtest' && <BacktestView />}
              </Suspense>
          </div>
          </ErrorBoundary>
          <div style={{display:'flex',gap:12}}>
            <div className="panel" style={{flex:1}}>
              <OrderBook />
            </div>
            <div className="panel" style={{width:320}}>
              <TradesView />
            </div>
          </div>
        </div>
        <div className="right">
          <div className="panel">
            <PortfolioView />
          </div>
        </div>
      </div>
    </TradeProvider>
  )
}
