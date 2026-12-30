import { useEffect, useState } from 'react'
import { navLinks, profile } from '../constants'
import { themes } from '../lib/theme'
import useActiveSection from '../hooks/useActiveSection'
import Icon from './Icon'

const sectionIds = navLinks.map(({link})=>link.slice(1));
const isMac = /mac|iphone|ipad/i.test(navigator.platform);

const NavBar = ({theme, onThemeChange, onOpenPalette}) => {
    const [scrolled, setScrolled]=useState(false);
    const [menuOpen, setMenuOpen]=useState(false);
    const activeSection = useActiveSection(sectionIds);
    const closeMenu =()=>setMenuOpen(false);
    const isActive =(link)=>link.slice(1)===activeSection?'location':undefined;

    const themeIndex = themes.findIndex(({id})=>id===theme);
    const nextTheme = themes[(themeIndex+1)%themes.length];

    useEffect(()=>{
        const handleScroll =()=>setScrolled(window.scrollY>10);
        handleScroll();
        window.addEventListener('scroll', handleScroll, {passive:true});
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
    <header className={`navbar ${scrolled || menuOpen?'scrolled':''}`}>
        <div className="inner">
            <a href="#hero" className="logo" onClick={closeMenu}>{profile.name}</a>

            <nav className="desktop" aria-label="Main">
                <ul>
                    {navLinks.map(({link,name})=>(
                        <li key ={name}>
                            <a href={link} aria-current={isActive(link)}>{name}</a>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="flex items-center gap-1 lg:gap-2">
                <button type="button" className="palette-trigger" aria-label="Open command palette" onClick={onOpenPalette}>
                    <kbd>{isMac?'⌘K':'Ctrl K'}</kbd>
                </button>
                <button type="button" className="icon-btn lg:hidden" aria-label="Search and quick actions" onClick={onOpenPalette}>
                    <Icon name="search"/>
                </button>
                <button
                    type="button"
                    className="icon-btn max-lg:hidden"
                    title={`Theme: ${themes[themeIndex].name}`}
                    aria-label={`Theme: ${themes[themeIndex].name}. Switch to ${nextTheme.name}`}
                    onClick={()=>onThemeChange(nextTheme.id)}
                >
                    <Icon name={theme}/>
                </button>
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn btn-secondary max-lg:hidden">Resume</a>
                <a href="#contact" className="btn btn-primary max-lg:hidden">Contact Me</a>
                <button
                    type="button"
                    className="icon-btn lg:hidden flex-col gap-1.5 -mr-2.5"
                    aria-label={menuOpen?'Close menu':'Open menu'}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-menu"
                    onClick={()=>setMenuOpen((open)=>!open)}
                >
                    {[menuOpen && 'translate-y-2 rotate-45', menuOpen && 'opacity-0', menuOpen && '-translate-y-2 -rotate-45'].map((state, index)=>(
                        <span key={index} className={`block w-6 h-0.5 rounded-full bg-ink transition-all duration-300 ${state || ''}`}/>
                    ))}
                </button>
            </div>
        </div>

        <nav id="mobile-menu" className="mobile" aria-label="Mobile" hidden={!menuOpen}>
            <ul>
                {[...navLinks, {name:'Contact Me', link:'#contact'}].map(({link,name})=>(
                    <li key={name}>
                        <a href={link} aria-current={isActive(link)} onClick={closeMenu}>{name}</a>
                    </li>
                ))}
                <li>
                    <a href={profile.resumeUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>Resume</a>
                </li>
            </ul>
            <div className="theme-options" role="group" aria-label="Theme">
                {themes.map(({id,name})=>(
                    <button key={id} type="button" aria-pressed={id===theme} onClick={()=>onThemeChange(id)}>
                        {name}
                    </button>
                ))}
            </div>
        </nav>
    </header>
  )
}

export default NavBar
