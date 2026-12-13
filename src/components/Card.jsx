import React from 'react'

const Card = (props) => {
  return (
    <div className="aura aura-silver">
        <div className="card bg-base-100">
            <div className="card card-side bg-base-100 shadow-sm w-120 w-max-xl h-73 p-1.5  overflow-y-auto">
              <figure className='w-50  shrink-0 '>
                <img
                  src={props.userImg}
                  alt="Movie"  className='h-full w-full object-cover'/>
              </figure>
              <div className="card-body flex-1 min-w-0">
                <h2 className="card-title font-semibold">{props.userName}</h2>
                <h2 className="card-title font-semibold">{props.userId}</h2>
                <p className= 'break-words font-medium text-gray-600'>
                  {props.userAddress}
                </p>
                <p className=" font-semibold">{props.userPhone}</p>
                <div className="card-actions  mt-auto flex flex-nowrap justify-between items-center gap-1.5 ">
                  <button className="btn btn-primary">Watch</button>
                  <button className="btn btn-primary">Watch</button>
                  <button className="btn btn-primary">Watch</button>
                </div>
              </div>
            </div>
        </div>
      </div>
  )
}

export default Card
