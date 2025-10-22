import React from 'react'
import Container from '../components/Container'
import { artistsData } from '../assets/artistData'
import Heading from '../components/Heading'
import ArtistCard from '../components/ArtistCard'

const Artists = () => {
  return (
    <Container>
      <div className="flex flex-col gap-2">
        <Heading title="Popular Artists" className={"hover:no-underline"} />
        <div className="grid grid-cols-5 gap-2">
          {artistsData?.map((artist) => (
            <ArtistCard key={artist?.id} artist={artist} />
          ))}
        </div>
      </div>
    </Container>
  )
}

export default Artists