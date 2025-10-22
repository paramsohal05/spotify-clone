import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter} from "react-icons/fa6";
import { Tooltip } from 'react-tooltip';


const companyData=[
    {
      id:1,
      title:"About",
      href:""
    },
    {
      id:2,
      title:"Jobs",
      href:""
    },
    {
      id:3,
      title:"For the Record",
      href:""
    },
  
  ]
  
  const communitiesData=[
    {
      id:1,
      title:"For Artists",
      href:""
    },
    {
      id:2,
      title:"Developers",
      href:""
    },
    {
      id:3,
      title:"Advertising",
      href:""
    },
    {
      id:4,
      title:"Investors",
      href:""
    },
    {
      id:5,
      title:"Vendors",
      href:""
    },
  
  ]
  
  const usefulLinksData=[
    {
      id:1,
      title:"Support",
      href:""
    },
    {
      id:2,
      title:"Free Mobile App",
      href:""
    },
  
  ]
  
  const spotifyPlansData=[
    {
      id:1,
      title:"Premium Individual",
      href:""
    },
    {
      id:2,
      title:"Premium Duo",
      href:""
    },
    {
      id:3,
      title:"Premium Family",
      href:""
    },
    {
      id:4,
      title:"Premium Student",
      href:""
    },
    {
      id:5,
      title:"Premium Free",
      href:""
    }
  
  
  ]
  
  const socialMediaData=[
    {
     id:1,
     tt:"Instagram",
     icon:<FaInstagram size={"20px"}/>,
     href:"https://www.instagram.com/spotify/"
  
    },
    {
      id:2,
      tt:"Twitter",
      icon:<FaTwitter size={"20px"}/>,
      href:"https://twitter.com/spotify"
   
     },
     {
      id:3,
      tt:"Facebook",
      icon:<FaFacebook size={"20px"}/>,
      href:"https://www.facebook.com/Spotify"
   
     },
  ]
  
  const footerData=[
    {
      id:1,
      title:"Legal",
      href:"https://www.spotify.com/in-en/legal/end-user-agreement/"
    },
    {
      id:2,
      title:"Safety & Privacy Center",
      href:"https://www.spotify.com/in-en/safetyandprivacy"
    },
    {
      id:3,
      title:"Privacy Policy",
      href:"https://www.spotify.com/in-en/legal/privacy-policy/"
    },
    {
      id:4,
      title:"Cookies",
      href:"https://www.spotify.com/in-en/legal/cookies-policy/"
    },
    {
      id:5,
      title:"About Ads",
      href:"https://www.spotify.com/in-en/legal/privacy-policy/#s3"
    },
    {
      id:6,
      title:"Accessibility",
      href:"https://www.spotify.com/in-en/accessibility"
    },
  
  ]

const Footer = () => {
  return (
    <div>
        <div className='flex justify-between my-10 px-5'>
        {/* informations colums */}
        <div className='flex justify-between w-10/12 px-8'>
          {/* column 1 company*/}
        <div className='flex flex-col gap-1'>
          <h1 className='text-slate-200 font-semibold'>Company</h1>
          <ul className='text-gray-400 text-sm font-semibold flex flex-col gap-1'>
            {
              companyData.map(({id, title, href})=>(
                <li key={id} className='cursor-pointer hover:underline w-fit hover:text-slate-200'><a href={href}>{title}</a></li>
              ))
            }
            
          </ul>
        </div>
        {/* column2 communities */}
        <div className='flex flex-col gap-1'>
          <h1 className='text-slate-200 font-semibold'>Communities</h1>
          <ul className='text-gray-400 text-sm font-semibold flex flex-col gap-1'>
            {
              communitiesData.map(({id, title, href})=>(
                <li key={id} className='cursor-pointer hover:underline w-fit hover:text-slate-200'><a href={href}>{title}</a></li>
              ))
            }
            
          </ul>
        </div>
        {/* colmn3 */}
        <div className='flex flex-col gap-1'>
          <h1 className='text-slate-200 font-semibold'>Useful links</h1>
          <ul className='text-gray-400 text-sm font-semibold flex flex-col gap-1'>
            {
              usefulLinksData.map(({id, title, href})=>(
                <li key={id} className='cursor-pointer hover:underline w-fit hover:text-slate-200'><a href={href}>{title}</a></li>
              ))
            }
            
          </ul>
        </div>
        {/* spotify plans */}
        <div className='flex flex-col gap-1'>
          <h1 className='text-slate-200 font-semibold'>Spotify Plans</h1>
          <ul className='text-gray-400 text-sm font-semibold flex flex-col gap-1'>
            {
              spotifyPlansData.map(({id, title, href})=>(
                <li key={id} className='cursor-pointer hover:underline w-fit hover:text-slate-200'><a href={href}>{title}</a></li>
              ))
            }

            
          </ul>
        </div>
        </div>
        {/* siocial media */}
        <div className='flex gap-4 '>
          {
            socialMediaData.map(({id, tt, href, icon})=>(
              <div className='flex gap-2  bg-[#272727] p-2 rounded-full h-9' key={id}>
                <a data-tooltip-id={tt} data-tooltip-place='bottom' data-tooltip-delay-show={300} data-tooltip-variant='light' href={href} target='_blank'>{icon}</a>
                <Tooltip id={tt} style={{padding:"1px"}}>{tt}</Tooltip>
              </div>
            ))
          }
        </div>
       </div>
       {/* row6 */}
       <hr className='my-3 border-t-[0.2px] border-gray-500'/>
       {/* footer */}
       <div className='flex justify-between mb-5'>
       <ul className='flex gap-4 px-10 '>
         {
          footerData.map(({id, title, href})=>(
            <li key={id} className='text-sm text-gray-400 hover:text-slate-200'><a href={href}>{title}</a></li>
          ))
         }
        
       </ul>
       <p className='text-gray-400 text-sm'>&#169; <span>2024 Spotify AB</span></p>
       </div>
    </div>
  )
}

export default Footer