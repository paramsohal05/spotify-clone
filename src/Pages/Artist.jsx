import React from 'react'
import { useParams } from 'react-router-dom'
import Container from '../components/Container'

const Artist = () => {
  const singer=useParams()
  console.log("singer", singer)
  return (
    <Container>
      <div className='text-white'>Singer</div>
    </Container>
  )
}

export default Artist