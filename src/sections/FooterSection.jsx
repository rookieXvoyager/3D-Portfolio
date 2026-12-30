import SocialIcon from '../components/SocialIcon'
import { profile, socialLinks } from '../constants'

const FooterSection = () => {
  return (
    <footer className="footer">
        <div className="footer-container">
            <div className="flex flex-col justify-center">
                <p>{profile.role}</p>
            </div>
            <div className="socials">
                {socialLinks.map(({name, label, url})=>(
                    <a className='icon' key={name} href={url} aria-label={label}
                       {...(name!=='email' && {target:'_blank', rel:'noreferrer'})}>
                        <SocialIcon name={name}/>
                    </a>
                ))}
            </div>
            <div className="flex flex-col justify-center md:items-end items-center">
                <p className="text-center md:text-end">
                    ©{new Date().getFullYear() } {profile.name}. All rights reserved.
                </p>
            </div>
        </div>
    </footer>
  )
}

export default FooterSection
