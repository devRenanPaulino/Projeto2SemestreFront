import React from 'react'
import Header from '../Components/Header'
import Home from './Home'
import Footer from '../Components/Footer'

import "../../public/css/fonts.css"
import "../../public/css/stylesGENERAL.css"
import "../../public/css/stylesLG.css"
import "../../public/css/stylesMD.css"
import "../../public/css/stylesSM.css"
import "../../public/css/stylesXL.css"
import "../../public/css/stylesXS.css"

const App = () => {
  return ( 
    <>
      <Header />
      <Home />
      <Footer />
    </>
  )
}

export default App
