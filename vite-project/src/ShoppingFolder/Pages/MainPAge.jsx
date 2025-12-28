import React, { useState } from 'react'
import Header from './Components/Header'
import Banner from './Components/Banner'
import Collections from './Components/Collections'
import Footer from './Components/Footer'

import { Gents,Ladies } from '../data'
import WomenCollections from './Components/WomenCollections'

const MainPAge = () => {
    const [GentsFashion,setGentsFashion]=useState(Gents)
    let [LadiesFashion,setLadiesFashion]=useState(Ladies)
    console.log(Gents);
    
  return (
    <div>
      <Header/>
      <Banner/>
      <Collections gentsfashion={GentsFashion}/>
      <WomenCollections ladiesfashion={LadiesFashion}/>
      <Footer/>
    </div>
  )
}

export default MainPAge
