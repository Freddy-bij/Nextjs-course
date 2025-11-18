import Link from "next/link"




const NavBar = () => {
  return (
    <div className="flex justify-between p-2 bg-blue-200">
        <h1>logo</h1>
        <ul className="flex gap-2">
            <Link href='/'><li>Home</li></Link>
           <Link href='/about'><li>about</li></Link> 
            <Link href='/contact'><li>contact</li></Link> 
             <Link href='/dashboard'><li>Dashboard</li></Link> 
        </ul>
    </div>
  )
}

export default NavBar