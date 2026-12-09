import { Link } from 'react-router'
import { about, type AboutLink } from '../../content/about'
import { site } from '../../content/site'
import { usePageTitle } from '../../navigation/usePageTitle'
import PlaceholderImage from '../../components/ui/PlaceholderImage'
import PhotoGallery from '../../components/ui/PhotoGallery'
import TerminalCard, { TerminalLine } from './TerminalCard'

/**
 * A coloured, underlined link in the intro, with a small logo before the name when it has one.
 * The logo and its name never break apart, so a logo always sits on the same line as its name.
 * A long name (West Ottawa Basketball Association) keeps only its first word with the logo, so it still fits on a phone.
 */
const LONG_NAME = 20

function IntroLink({ link }: { link: AboutLink }) {
  const space = link.text.length > LONG_NAME ? link.text.indexOf(' ') : -1
  const first = space === -1 ? link.text : link.text.slice(0, space)
  const rest = space === -1 ? '' : link.text.slice(space)
  const content = link.logo ? (
    <>
      <span className="about-link__lead">
        <img className="about-link__logo" src={link.logo} alt="" />
        {first}
      </span>
      {rest}
    </>
  ) : (
    link.text
  )
  const className = `about-link about-link--${link.tone}`
  if (link.internal) {
    return (
      <Link className={className} to={link.href}>
        {content}
      </Link>
    )
  }
  return (
    <a className={className} href={link.href} target="_blank" rel="noopener">
      {content}
      <span className="visually-hidden"> {site.ui.opensInNewTab}</span>
    </a>
  )
}

/** About Me: 3 terminal cards (intro, skills and tools, hobbies) on the left; the profile photo centred beside the intro, and a photo collage below it. */
function AboutPage() {
  usePageTitle(about.title)
  return (
    <>
      <h1 className="visually-hidden">{about.title}</h1>
      <div className="about-layout">
        <TerminalCard label={about.title} className="about-intro">
          <TerminalLine folder={about.prompt} command={about.aboutCommand} />
          {about.intro.map((paragraph, p) => (
            <p key={p} className="terminal__text">
              {p === 0 && (
                <>
                  <span className="terminal__prompt">{about.aboutFolder} $</span>{' '}
                </>
              )}
              {paragraph.map((part, i) => (typeof part === 'string' ? <span key={i}>{part}</span> : <IntroLink key={i} link={part} />))}
            </p>
          ))}
        </TerminalCard>

        {/* Centred beside the intro card. */}
        <PlaceholderImage src={about.photo} name={site.name} text={site.initials} alt={about.photoAlt} shape="photo" />

        <div className="about-cards">
          <TerminalCard label={about.skills.label}>
            {about.skills.commands.map(([folder, command]) => (
              <TerminalLine key={command + folder} folder={folder} command={command} />
            ))}
            <div className="skills-grid">
              {about.skills.groups.map(({ group, items }) => (
                <section key={group} className="skills-group">
                  <h2 className="skills-group__title">{group}</h2>
                  <ul className="skills-group__list">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </TerminalCard>

          <TerminalCard label={about.hobbies.label}>
            {about.hobbies.commands.map(([folder, command]) => (
              <TerminalLine key={command + folder} folder={folder} command={command} />
            ))}
            <ul className="hobby-list">
              {about.hobbies.items.map(({ emoji, label }) => (
                <li key={label}>
                  <span className="hobby-list__emoji" aria-hidden="true">
                    {emoji}
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </TerminalCard>
        </div>

        <div className="about-collage">
          <PhotoGallery photos={about.photos} label={about.photosLabel} size="collage" />
        </div>
      </div>
    </>
  )
}

export default AboutPage
