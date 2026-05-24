import React, { useContext } from 'react'
import { ThemeContext } from '../Theme/ThemeProvider'

const Footer = () => {
  const {theme}=useContext(ThemeContext)
  return (
    <div className={`container-fliuid text-center p-4 ${theme=='light' ? 'bg-light text-dark': 'bg-dark text-light'}`}> Copyright SAVANA </div>
  )
}

export default Footer