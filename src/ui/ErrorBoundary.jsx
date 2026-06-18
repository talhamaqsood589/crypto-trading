import React from 'react'

export default class ErrorBoundary extends React.Component{
  constructor(props){super(props);this.state={err:null}}
  static getDerivedStateFromError(err){return {err}}
  componentDidCatch(e,info){console.error(e,info)}
  render(){
    if(this.state.err) return <div role="alert">An error occurred. {String(this.state.err)}</div>
    return this.props.children
  }
}
