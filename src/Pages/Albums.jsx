import React from 'react'
import { albumsData } from '../assets/albumsData'
import AlbumItem from '../components/AlbumCard'
import Container from '../components/Container'
import Heading from '../components/Heading'

const Albums = () => {

  return (
    <Container>
      <Heading title='Popular Albums' className={'hover:no-underline'}/>
      {/* bottom album list */}
      <div className='grid grid-cols-4 items-center gap-2 '>
          {albumsData?.map((album)=>
          <AlbumItem album={album} key={album?.id}/>)}
      </div>
     
  </Container>
  )
}

export default Albums