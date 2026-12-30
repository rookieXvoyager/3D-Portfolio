import React from 'react'
import { words } from '../constants'
import Button from '../components/Button'
import HeroExperience from '../components/HeroModels/HeroExperience'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import AnimatedCounter from '../components/AnimatedCounter';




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
        <div className="absolute inset-0 -z-10">
  <img
    src="/images/bg.png"
    alt="background"
    className="w-full h-full object-cover"
  />
</div>

        <div className="hero-layout">
            {/* {left : herocontent} */
                <header className='flex flex-col justify-center w-full min-w-0'>
                    <div className='flex flex-col gap-7'>
                        <div className="hero-text">
                            <h1>Shaping     
                                <span className='slide'>
                                    <span className='wrapper'>
                                        {words.map((word)=>
                                        (<span key={word.text} className='flex items-center md:gap-3 gap-1 pb-2'>
                                            <img src={word.imgPath} alt={word.text}
                                            className='xl:size-12 md:size-10 size-7 md:p-1 p-1 rounded-full bg-white-50' />
                                            <span>{word.text}</span>
                                        </span>

                                        ))}
                                    </span>
                                </span>
                            </h1>
                            <h1>into Real Projects</h1>
                            <h1>that Deliver Results</h1>
                            <p className='text-white-50 text-base md:text-xl max-w-xl my-4 relative z-10 pointer-events-none'>
                                Hey there! I'm Sohan, a developer based in India with an intent to revolutionize 
                            </p>
                                <Button  className="md:w-80 md:h-16 w-60 h-12"
                                href="#work"
                                text="See my work"/>


                        </div>
                    </div>
                </header>
            }
            {/* {right content- 3d model} */}
            <figure className="min-w-0">
                <div className="hero-3d-layout">
                    <HeroExperience/>
                </div>
            </figure>
        </div>
        <AnimatedCounter/>
      </section>
    </div>
  )
}

export default Hero
