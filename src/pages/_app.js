// pages/_app.js (or src/pages/_app.js)
import '../styles/globals.css'
import '../styles/sections.css'

export default function App({ Component, pageProps }) {
    
  return <Component {...pageProps} />
}