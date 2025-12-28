import React from 'react'

const WomenCollections = (props) => {
    let {title, image1,image2,image3,image4,image5,image6}=props.ladiesfashion

  return (
    <div className='collectionSections'>
      <h2>{title}</h2>
      <div className="bannerBox">
           <img src="src/assets/LadiesBanner.gif" alt="" /> 
        </div>
      
      <div className='womenImages'>
        <img src={image1} alt={title} />
        <img src={image2} alt={title} />
        <img src={image3} alt={title} />
        <img src={image4} alt={title} />
        <img src={image5} alt={title} />
        <img src={image6} alt={title} />
      </div>
    </div>
  )
}

export default WomenCollections
