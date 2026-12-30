import SocialIcon from "./SocialIcon";
import { profile, socialLinks } from "../constants";

// Lightweight stand-in for the 3D contact scene
const ContactCard = () => (
  <div className="card-border rounded-xl p-5 md:p-10 h-full flex flex-col justify-center gap-6">
    <div>
      <p className="text-2xl font-semibold">{profile.name}</p>
      <p className="mt-1 text-white-50">{profile.role}</p>
      <p className="mt-1 text-blue-50">{profile.location}</p>
    </div>
    <ul className="space-y-3">
      {socialLinks.map(({ name, text, url }) => (
        <li key={name}>
          <a
            href={url}
            className="flex items-center gap-3 rounded-lg border border-blue-100 px-3 py-3 text-white-50 hover:text-white transition-colors"
            {...(name !== "email" && { target: "_blank", rel: "noreferrer" })}
          >
            <SocialIcon name={name} className="size-5 flex-none" />
            <span className="min-w-0 text-sm md:text-base break-words">{text}</span>
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default ContactCard;
