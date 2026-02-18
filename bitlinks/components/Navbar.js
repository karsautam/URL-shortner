import Link from 'next/link'
import React from 'react'


const Navbar = () => {
    return (
        <div>
            <nav className='h-16 bg-purple-700 flex justify-between px-3 items-center'>
                <div className="logo font-bold text-lg">
                    Bitlinks
                </div>

                <ul className='flex justify-center gap-6 items-center'>
                    <Link href="/"><li>Home</li></Link>
                    <Link href="/about"><li>About</li></Link>
                    <Link href="/shorten"><li>Shorten</li></Link>
                    <Link href="/contact"><li>Contect us</li></Link>
                    <li className='flex gap-4'>
                        <Link href='/shorten'><button className='bg bg-purple-500 shadow-lg rounded-lg  p-3 py-1 font-bold'>Try now</button></Link>
                        <Link href='/github'><button className='bg bg-purple-500 shadow-lg rounded-lg p-3 py-1 font-bold'>Github</button></Link>
                    </li>
                </ul>
            </nav>
        </div>
    )
}

export default Navbar
