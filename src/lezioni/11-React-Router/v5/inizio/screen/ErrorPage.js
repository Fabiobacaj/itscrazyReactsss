import React from 'react'
import {useNavigate} from 'react-router-dom'

const ErrorPage = () => {
  const navigate = useNavigate()
  return (
    <div>
      <h4>ERROR PAGE</h4>
      <button className='btn btn-success mt-4' onClick={()=>navigate('/Home')}>Back to home</button>
    </div>
  )
}

export default ErrorPage