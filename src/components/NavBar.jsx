import { useEffect, useState } from 'react'
import { navLinks } from '../constants'

const NavBar = () => {
    // implementing the background for navbar just below 
    const [scrolled, setScrolled]=useState(false);
    const [menuOpen, setMenuOpen]=useState(false);
    const closeMenu =()=>setMenuOpen(false);

    useEffect(()=>{
        const handleScroll =()=>{
            const isScrolled = window.scrollY>10;
            setScrolled(isScrolled);

        }
        handleScroll();
        window.addEventListener('scroll', handleScroll);
        return ()=>window.removeEventListener('scroll' , handleScroll);
    },[])

    // close the mobile menu on Escape, or when the desktop links take over
    useEffect(()=>{
        if(!menuOpen) return;
        const desktop = window.matchMedia('(min-width: 1024px)');
        const handleKeyDown =(e)=>{
            if(e.key==='Escape') setMenuOpen(false);
        }
        const handleDesktop =(e)=>{
            if(e.matches) setMenuOpen(false);
        }
        window.addEventListener('keydown', handleKeyDown);
        desktop.addEventListener('change', handleDesktop);
        return ()=>{
            window.removeEventListener('keydown', handleKeyDown);
            desktop.removeEventListener('change', handleDesktop);
        }
    },[menuOpen])

  return (
    <header className={`navbar ${scrolled || menuOpen?'scrolled':'not-scrolled'}`}>
        <div className="inner">
            <a href="#hero" className="logo" onClick={closeMenu}>
                Sohan Dhanki | Portfolio
            </a>
            <nav className="desktop" aria-label="Main">
                <ul>
                    {navLinks.map(({link,name})=>(
                        <li key ={name} className='group'>
                            <a href={link}>
                                <span>{name}</span>
                                <span className='underline'/>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
            <a href="#contact" className="contact-btn group">
                <div className="inner">
                    <span>Contact Me</span>
                </div>
            </a>
            <button
                type="button"
                className="menu-toggle"
                aria-label={menuOpen?'Close menu':'Open menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={()=>setMenuOpen((open)=>!open)}
            >
                <span className={menuOpen?'translate-y-2 rotate-45':''}/>
                <span className={menuOpen?'opacity-0':''}/>
                <span className={menuOpen?'-translate-y-2 -rotate-45':''}/>
            </button>
        </div>
        <nav id="mobile-menu" className="mobile" aria-label="Mobile" hidden={!menuOpen}>
            <ul>
                {[...navLinks, {name:'Contact Me', link:'#contact'}].map(({link,name})=>(
                    <li key={name}>
                        <a href={link} onClick={closeMenu}>{name}</a>
                    </li>
                ))}
            </ul>
        </nav>
    </header>
  )
}

export default NavBar
