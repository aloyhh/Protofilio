import './style.css'
import { useState } from 'react'

export default function Header() {

  const [isActive, setIsActive] = useState(false)

  const HandleClick = () => {
    setIsActive(!isActive)
  }

  return (
    <> 
      <div className="header">
        <h1>ALI</h1>
        
        <div className={`nav ${isActive ? 'Active': ''}`}>
         <ul>
         <li><a href="#">Home</a></li>
         <li><a href="#">Projects</a></li>
         <li><a href="#">About</a></li>
         <li><a href="#">Contacts</a></li>
         </ul>
        </div>

        <div className='burger' onClick={HandleClick}>
          <div className="line1"></div>
          <div className="line2"></div>
          <div className="line3"></div>
        </div>
      </div>



    </>
  
  )
}