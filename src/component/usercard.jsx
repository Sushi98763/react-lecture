import React from 'react'
import sushil from '../assets/sushil.jpeg'
import './usercard.css'   // ⭐ CSS import

const UserCard = ( props) => {
  return (
    <div className='user-container'>
      <p id='user-name'>{props.name}</p>
      <img id='user-image' src={sushil} alt='love' />
      <p id='user-desc'>{props.desc}</p>
    </div>
  )
}

export default UserCard
