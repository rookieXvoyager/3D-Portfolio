import React from 'react'
import {useRef} from 'react';
// adding animations to each project section using psap
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {useGSAP} from '@gsap/react';
gsap.registerPlugin(ScrollTrigger);

const ShowCaseSection = () => {
    const sectionRef= useRef(null);
    const project1Ref =useRef(null);
    const project2Ref =useRef(null);
    const project3Ref =useRef(null);
    
    // using USEGSAP hook to apply animations
    useGSAP(()=>{
        const projects =[project1Ref.current,project2Ref.current, project3Ref.current]
    projects.forEach((card, index)=>{
            gsap.fromTo(
                card,
                {
                    y:50,opacity:0
                },
                {y:0, opacity:1,duration:1, delay:(0.3)*(index+1),
                    scrollTrigger:{
                        trigger:card,
                        start:'top bottom-=100',

                    }
                }
            )
    })
    gsap.fromTo(sectionRef.current,{opacity:0},{opacity:1, duration:1.5});
    }
    ,[]);
    return (

    <section ref ={sectionRef} id="work" className="app-showcase">
        <div className="w-full">
            <div className="showcaselayout">
                {/* {LEFT SIDE} */
                    <div className="first-project-wrapper" ref ={project1Ref}>
                        <div className="image-wrapper">
                            <img src="/images/project1.png" alt="EcoHaul sustainable waste management system"/>
                        </div>
                        <div className="text-content">
                            <h2>EcoHaul - Sustainable Waste Management & Segregation System</h2>
                            <p className='text-white-50 md:text-xl'>
                                A full-stack platform for AI-assisted waste classification, blockchain-backed transparency, RBAC, rewards, and data-driven environmental analytics.
                            </p>
                        </div>
                    </div>
                }
                {/* {RIGHT SIDE} */
                <div className="project-list-wrapper overflow-hidden">
                    <div className="project" ref={project2Ref}>
                        <div className='image-wrapper bg-[#ffefdb]'>
                            <img src='/images/project2.png' alt='Library Management Platform'/>
                        </div>
                        <h2>Library Management Platform</h2>
                    </div>

                     <div className="project" ref={project3Ref}>
                        <div className='image-wrapper bg-[#ffe7eb]'>
                            <img src='/images/project3.png' alt='YC Directory'/>
                        </div>
                        <h2>YC Directory - A Project Showcase application</h2>
                    </div>
                </div>
                }
            </div>
        </div>
      
    </section>
  )
}

export default ShowCaseSection
