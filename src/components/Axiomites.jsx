import React from 'react'
import Card from './Card.jsx'

const Axiomites = (props) => {
  const user = props.user;
  return (
      <div className='flex shrink-0 gap-4 p-6 flex-wrap justify-center items-center'>
        {user.map((elm,idx) => {
          return <Card userImg = {elm.img} userName = {elm.name} userId = {elm.id} userAddress = {elm.address} userPhone = {elm.phone} userFb = {elm.fb} key = {idx} id = {idx} />
        })}
       
      </div>
  )
}

export default Axiomites
       