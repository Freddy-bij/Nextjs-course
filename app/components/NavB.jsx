import Link from 'next/link'
import React from 'react'

const NavB = () => {
  return (
    <div className='bg-black flex justify-between text-white p-1'>
        <Link href="/"><h1>logo</h1></Link>
        <p>logout</p>
    </div>
  )
}

export default NavB