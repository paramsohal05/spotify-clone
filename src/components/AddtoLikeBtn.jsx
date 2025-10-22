import React from 'react'
import { Toaster } from 'react-hot-toast'
import { FaCircleCheck } from 'react-icons/fa6'
import { IoIosAddCircleOutline } from 'react-icons/io'
import { Tooltip } from 'react-tooltip'

const AddtoLikeBtn = ({handleAddToLib, addedAlbmSngToLib, ttContent, ttId}) => {
  return (
    <div onClick={handleAddToLib}
    className='cursor-pointer '>
            <Toaster/>
            <a data-tooltip-id={`${addedAlbmSngToLib? ttId[0]: ttId[1] }`} >
              {addedAlbmSngToLib? 
              <FaCircleCheck className=' text-green-600 hover:text-green-500 bg-black rounded-full' size={"35px"} />
             :
             <IoIosAddCircleOutline className='text-slate-400 hover:text-white' size={"30px"} />
             }
            </a>
            <Tooltip id={`${addedAlbmSngToLib? ttId[0]: ttId[1] }`} style={{padding:"1px"}}>
              <p>{addedAlbmSngToLib? ttContent[0]:ttContent[1]} </p>
            </Tooltip>
            
          </div>
  )
}


export default AddtoLikeBtn