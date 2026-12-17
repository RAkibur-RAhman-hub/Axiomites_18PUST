import React from 'react'
import Image from './Internet.jpg'
import { Smartphone } from 'lucide-react';
import { FaFacebook } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";
import { FaGithub } from "react-icons/fa";

const Card = (props) => {
  return (
    <div className="aura aura-silver">
        <div className="card bg-base-100">
            <div className="card card-side bg-base-100 shadow-sm w-120 w-max-xl h-73 p-1.5  overflow-y-auto">
              <figure className='w-50  shrink-0 '>
                <img
                  src={Image}
                  alt="Movie"  className='h-full w-full object-cover'/>
              </figure>
              <div className="card-body flex-1 min-w-0">
                <h2 className="card-title font-semibold">{props.userName}</h2>
                <h2 className="card-title font-semibold">{props.userId}</h2>
                <p className= 'break-words font-medium text-gray-600'>
                  {props.userZilla}
                </p>
                <p className=" font-semibold"><Smartphone size={25} strokeWidth={1.75} />{props.userPhone}</p>
                <div className="card-actions  mt-auto flex flex-nowrap justify-between items-center gap-1.5 ">
                  <button className="btn btn-primary"><a href={props.userFb} target="_blank" rel="noopener noreferrer"><FaFacebook className='w-5 h-5' /></a></button>
                  <button className="btn btn-primary"><BiLogoGmail className='w-5 h-5' /></button>
                  <button className="btn btn-primary"><FaGithub className='w-5 h-5' /></button>
                </div>
              </div>
            </div>
        </div>
      </div>
  )
}

export default Card
