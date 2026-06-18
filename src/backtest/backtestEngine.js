// Simple backtest engine: runs moving average crossover strategy
export function runMACrossover({candles, short=10, long=30, initialCap=10000}){
  const results = {trades:[], equityCurve:[]}
  let position = 0
  let cash = initialCap
  let btc = 0
  const prices = candles.map(c=>c.c)
  function sma(arr, len, idx){
    if(idx+1 < len) return null
    let s=0
    for(let i=idx-len+1;i<=idx;i++) s+=arr[i]
    return s/len
  }
  for(let i=0;i<prices.length;i++){
    const s = sma(prices, short, i)
    const l = sma(prices, long, i)
    const price = prices[i]
    if(s!==null && l!==null){
      const last = results.trades[results.trades.length-1]
      if(s>l && position<=0){
        // buy full with cash
        const amount = cash / price
        btc += amount
        cash -= amount*price
        position = 1
        results.trades.push({t:candles[i].t,side:'buy',price,amount})
      }else if(s<l && position>=0){
        // sell all
        const amount = btc
        cash += amount*price
        btc = 0
        position = -1
        results.trades.push({t:candles[i].t,side:'sell',price,amount})
      }
    }
    results.equityCurve.push({t:candles[i].t, equity: cash + btc*price})
  }
  results.final = {cash, btc, equity: cash + btc*prices[prices.length-1]}
  return results
}
