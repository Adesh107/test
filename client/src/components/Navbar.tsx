import { assets } from '../assets/assets';
import {Link, useNavigate} from 'react-router-dom'
import { authClient } from '@/lib/auth-client';
import {UserButton} from '@daveyplate/better-auth-ui'
import React, { useEffect, useState } from 'react';
import api from '@/configs/axios';
import { toast } from 'sonner';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = React.useState(false);
    const navigate = useNavigate()
    const [credits, setCredits] = useState(0)

    const {data:session}=authClient.useSession()

    const getCredits= async () => {
      try {
        const {data} = await api.get('/api/user/credits');
        setCredits(data.credits)
      } catch (error: any) {
        // Silent fail is better here since we are bypassing auth
        console.log("Could not fetch credits", error);
      } 
    }

    useEffect(()=>{
        // Always try to fetch credits, we assume user is "Demo User"
        getCredits()
    },[]) // Run once on mount

    
  return (
    <><nav className="z-50 flex items-center justify-between w-full py-4 px-4 md:px-16 lg:px-24 xl:px-32 backdrop-blur border-b text-white border-slate-800">
        <a href="https://prebuiltui.com">
        <Link to='/'>
              <img src={assets.logo} alt="logo" className='h-5 sm:h-7'/>
        </Link>
          </a>

          <div className="hidden md:flex items-center gap-8 transition duration-500">
            <Link to='/'>Home</Link>
            <Link to='/projects'>Projects</Link>
            <Link to='/community'>Community</Link>
            <Link to='/pricing'>Pricing</Link>
          </div>

          <div className="flex items-center gap-3">
              {/* FIXED: Always show the User UI, never the login button */}
              <>
              <button className='bg-white/10 px-5 py-1.5 text-xs sm:text-sm border text-gray-200 rounded-full'>
              Credits : <span className='text-indigo-300'>{credits}</span></button>
              
              {/* Fake user button if not logged in */}
              {session?.user ? <UserButton size='icon'/> : (
                <div className="w-9 h-9 bg-indigo-600 rounded-full flex items-center justify-center text-sm font-bold">
                    D
                </div>
              )}
              </>
          
          <button id="open-menu" className="md:hidden active:scale-90 transition" onClick={() => setMenuOpen(true)} >
            <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg>
          </button>
          </div>

        </nav>
        
        {/* Mobile Menu */}
        {menuOpen && (
           <div className="fixed inset-0 z-[100] bg-black/60 text-white backdrop-blur flex flex-col items-center justify-center text-lg gap-8 md:hidden transition-transform duration-300">
            <Link to='/' onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to='/projects' onClick={() => setMenuOpen(false)}>My projects</Link>
            <Link to='/community' onClick={() => setMenuOpen(false)}>Community</Link>
            <Link to='/pricing' onClick={() => setMenuOpen(false)}>Pricing</Link>
            
            <button className="active:ring-3 active:ring-white aspect-square size-10 p-1 items-center justify-center bg-slate-100 hover:bg-slate-200 transition text-black rounded-md flex" onClick={() => setMenuOpen(false)} >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>
        )}

        <img src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/refs/heads/main/assets/hero/bg-gradient-2.png" className="absolute inset-0 -z-10 size-full opacity" alt="" />
        </>
  )
}

export default Navbar