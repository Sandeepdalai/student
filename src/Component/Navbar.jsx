import React from 'react'
import ListItem from './ListItem'
import Logo from './Logo'

const Navbar = () => {
  return (
    <div id='navbar'>
        
            <div className="navbox">
                <div className="left">
                        <Logo/>
                </div>
                <div className="right">
                    <ListItem/>
                </div>
        </div>
    </div>
  )
}

export default Navbar