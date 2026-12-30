import { lazy } from 'react'
import { profile, words } from '../constants'
import Icon from '../components/Icon'
import SceneBoundary from '../components/SceneBoundary'
import { gsap, useGSAP } from '../lib/gsap'
import AnimatedCounter from '../components/AnimatedCounter';

// three.js loads separately, so the text never waits for the 3D room
const HeroExperience = lazy(() => import('../components/HeroModels/HeroExperience'));

const Hero = () => {
    useGSAP(()=>
    {
        gsap.fromTo('.hero-text h1',
            {
                y:50,
                opacity:0
            },
            {y:0,
                opacity:1,
                stagger:0.2,
                duration:1.25,
                ease:'power2.inOut'
            }
        )
    })
  return (
    <div>
      <section id ="hero" className="relative overflow-hidden">
        <div className="hero-layout">
            {/* {left : herocontent} */
                <header className='flex flex-col justify-center w-full min-w-0'>
                    <div className='flex flex-col gap-7'>
                        <div className="hero-text">
                            <h1>Shaping     
                                <span className='slide'>
                                    <span className='wrapper'>
                                        {words.map((word, index)=>
                                        (<span key={`${word.text}-${index}`} className='flex items-center md:gap-3 gap-1 pb-2'>
                                            <img src={word.imgPath} alt={word.text}
                                            className='xl:size-12 md:size-10 size-7 md:p-1 p-1 rounded-full bg-[#d9ecff]' />
                                            <span>{word.text}</span>
                                        </span>

                                        ))}
                                    </span>
                                </span>
                            </h1>
                            <h1>into Real Projects</h1>
                            <h1>that Deliver Results</h1>
                            <p className='text-soft text-base md:text-xl max-w-xl my-4 relative z-10 pointer-events-none'>
                                I'm {profile.name}, a {profile.role} in {profile.location} (B.Tech CSE '27). I build multi-agent LLM systems, full-stack web platforms and ML microservices.
                            </p>
                            <div className="hero-actions">
                                <a href="#work" className="btn btn-primary">
                                    See My Work <Icon name="arrowDown" className="size-4"/>
                                </a>
                                <div className="flex">
                                    <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn btn-secondary rounded-r-none">
                                        Resume
                                    </a>
                                    <a href={profile.resumeUrl} download className="btn btn-secondary rounded-l-none -ml-px" aria-label="Download resume">
                                        <Icon name="download" className="size-4"/>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>
            }
            {/* {right content- 3d model} */}
            <figure className="min-w-0">
                <div className="hero-3d-layout">
                    <SceneBoundary fallback={<div className="scene-fallback"/>}>
                        <HeroExperience/>
                    </SceneBoundary>
                </div>
            </figure>
        </div>
        <AnimatedCounter/>
      </section>
    </div>
  )
}

export default Hero
