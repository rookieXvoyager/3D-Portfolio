// Links to a section on the page. Smooth scrolling and the fixed navbar offset
// come from `scroll-behavior` and `scroll-margin-top` in index.css.
const Button = ({ text, className, href }) => {
  return (
    <a href={href} className={`${className ?? ''} cta-wrapper`}>
      <div className="cta-button group">
        <div className="bg-circle" />
        <p className="text">{text}</p>
        <div className="arrow-wrapper">
          <img src="/images/arrow-down.svg" alt="" />
        </div>
      </div>
    </a>
  )
}

export default Button
