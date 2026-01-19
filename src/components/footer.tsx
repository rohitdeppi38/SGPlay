import type { JSX } from 'react'
import {
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaFacebook,
  FaXTwitter
} from "react-icons/fa6";


function Footer(): JSX.Element {
  return (
    <div className='bg-gray-950 p-2'>
      <ol className='text-white flex justify-center p-2 gap-4 sm:gap-9 mx-auto flex-wrap'>

        <li>
          <a href="http://" target="_blank" rel="noopener noreferrer" className='hover:text-blue-600 transition duration-300 flex flex-col items-center' >
            <FaFacebook size={30} /><span className='text-white'>Facebook</span>
          </a>
        </li>

        <li>
          <a href="http://" target="_blank" rel="noopener noreferrer" 
          className='hover:text-gray-500 transition duration-300 flex flex-col items-center'>
            <FaGithub size={30} />Github
            </a>
          </li>
        <li><a href="http://" target="_blank" rel="noopener noreferrer" 
        className='hover:text-blue-400 flex flex-col items-center transition duration-300'>
          <FaLinkedin size={30} />Linkedin
        </a>
        </li>

        <li>
          <a href="" target="_blank" rel="noopener noreferrer" 
          className='hover:text-gray-500 flex flex-col items-center transition duration-300'>
            <FaXTwitter size={30} />Twitter
          </a>
        </li>

        <li>
          <a href="http://" target="_blank" rel="noopener noreferrer" 
          className='hover:text-pink-500 flex flex-col items-center transition duration-300'>
            <FaInstagram size={30} />Instagram
          </a>
        </li>

      </ol>
      <p className='text-gray-200 text-xs text-center my-2'>
        @copyright SGPlay.all rights are reserved
      </p>
    </div>
  )
}

export default Footer