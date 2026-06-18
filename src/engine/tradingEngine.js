// Pure JS trading engine: orderbook, matching, orders, simulation
export function makeEngine({onUpdate=()=>{}, initial=null}={}){
  // state
  const state = initial ? (typeof initial === 'string' ? JSON.parse(initial) : initial) : {
    balances:{USD:100000, BTC:1},
    orders:[], // open orders
    trades:[],
    book:{bids:[],asks:[]},
    candles: generateInitialCandles(),
    position:{size:0, avgPrice:0},
    realizedPnl:0
  }

  function generateInitialCandles(){
    const arr=[]
    let price=30000
    for(let i=0;i<500;i++){
      const open=price
      const close=open*(1+(Math.random()-0.5)*0.01)
      const high=Math.max(open,close)*(1+Math.random()*0.002)
      const low=Math.min(open,close)*(1-Math.random()*0.002)
      arr.push({t:Date.now()- (500-i)*60000, o:open,h:high,l:low,c:close,v:Math.random()*5})
      price=close
    }
    return arr
  }

  function step(){
    // simulate price move
    const last = state.candles[state.candles.length-1]
    const pct = (Math.random()-0.5)*0.002
    const newClose = last.c*(1+pct)
    const high = Math.max(last.c,newClose)*(1+Math.random()*0.001)
    const low = Math.min(last.c,newClose)*(1-Math.random()*0.001)
    const candle = {t:Date.now(),o:last.c,h:high,l:low,c:newClose,v:Math.random()*5}
    state.candles.push(candle)
    if(state.candles.length>1000)state.candles.shift()
    // match orders
    matchOrders(newClose)
    onUpdate(state)
  }

  function matchOrders(price){
    // matching supports market, limit, stop-loss/take-profit fields
    const remaining = []
    for(const o of state.orders){
      // stop orders: trigger when price crosses stopPrice
      if(o.type==='stop' && ((o.side==='buy' && price>=o.stopPrice) || (o.side==='sell' && price<=o.stopPrice))){
        // convert to market or limit
        if(o.execType==='market') executeOrder(o, price)
        else executeOrder(o, o.price||price)
        continue
      }

      if(o.type==='market'){
        executeOrder(o, applySlippage(price, o))
      }else if(o.type==='limit'){
        if((o.side==='buy' && price<=o.price) || (o.side==='sell' && price>=o.price)){
          executeOrder(o, applySlippage(o.price,o))
        }else remaining.push(o)
      }else{
        // support stop-loss / take-profit attached to an order
        if(o.stopLoss && ((o.side==='buy' && price<=o.stopLoss) || (o.side==='sell' && price>=o.stopLoss))){
          executeOrder(o, applySlippage(o.stopLoss,o))
        }else if(o.takeProfit && ((o.side==='buy' && price>=o.takeProfit) || (o.side==='sell' && price<=o.takeProfit))){
          executeOrder(o, applySlippage(o.takeProfit,o))
        }else remaining.push(o)
      }
    }
    state.orders = remaining
  }

  function applySlippage(price,o){
    const maxSlippage = o.slippagePct||0.001
    const sl = (Math.random()*2-1)*maxSlippage
    return price*(1+sl)
  }

  function executeOrder(o, execPrice){
    const notional = Math.abs(o.amount*execPrice)
    const feeRate = o.feeRate||0.001
    const fee = notional*feeRate
    if(o.side==='buy'){
      state.balances.USD -= notional + fee
      state.balances.BTC += o.amount
      // update position average
      const pos = state.position
      const newSize = pos.size + o.amount
      pos.avgPrice = newSize===0?0:((pos.avgPrice*pos.size)+(execPrice*o.amount))/newSize
      pos.size = newSize
    }else{
      state.balances.USD += notional - fee
      state.balances.BTC -= o.amount
      // realize PnL on sell
      const pos = state.position
      const sellSize = Math.min(pos.size, o.amount)
      if(sellSize>0){
        const pnl = (execPrice - pos.avgPrice)*sellSize
        state.realizedPnl += pnl - fee
        pos.size -= sellSize
        if(pos.size<=0){pos.avgPrice=0;pos.size=0}
      }
    }
    const tr = {id: 't_'+Date.now()+'_'+Math.random().toString(36).slice(2,8),t:Date.now(),price:execPrice,amount:o.amount,side:o.side,fee}
    state.trades.push(tr)
    if(state.trades.length>1000)state.trades.shift()
  }

  function placeOrder(order){
    order.id = 'o_'+Date.now()+'_'+Math.random().toString(36).slice(2,6)
    state.orders.push(order)
    return order.id
  }

  function cancelOrder(id){
    const idx = state.orders.findIndex(o=>o.id===id)
    if(idx>=0)state.orders.splice(idx,1)
  }

  function serialize(){
    return JSON.stringify(state)
  }

  function getState(){
    return state
  }

  return {step,placeOrder,cancelOrder,serialize,getState}
}
