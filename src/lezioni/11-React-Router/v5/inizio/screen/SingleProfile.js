import React from 'react'
import { useParams } from 'react-router-dom'

function SingleProfile() {
    const {id} = useParams();
  return (
    <div>Sono un Singolo Profilo con ID: {id}</div>
  )
}

export default SingleProfile