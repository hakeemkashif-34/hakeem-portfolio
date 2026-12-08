import { about } from '../../content/about'
import { site } from '../../content/site'
import { usePageTitle } from '../../navigation/usePageTitle'
import PlaceholderImage from '../../components/ui/PlaceholderImage'
import TerminalCard, { TerminalLine } from './TerminalCard'

/** About Me: a short intro terminal with a photo beside it, then a terminal listing skills, tools and hobbies. */
function AboutPage() {
  usePageTitle(about.title)
  return (
    <>
      <h1 className="visually-hidden">{about.title}</h1>
      <div className="about-intro">
        <TerminalCard label={about.title}>
          <TerminalLine folder={about.prompt} command={about.aboutCommand} />
          {about.paragraphs.map((text) => (
            <p key={text} className="terminal__text">
              {text}
            </p>
          ))}
        </TerminalCard>
        <PlaceholderImage src={about.photo} name={site.name} text={site.initials} alt={about.photoAlt} shape="photo" />
      </div>
      <TerminalCard label={about.listsLabel} className="about-skills">
        {about.sessions.map((session) => (
          <div key={session.commands[0][1]} className="terminal__session">
            {session.commands.map(([folder, command]) => (
              <TerminalLine key={command + folder} folder={folder} command={command} />
            ))}
            <div className="skills-grid">
              {session.groups.map(({ group, items }) => (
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
          </div>
        ))}
      </TerminalCard>
    </>
  )
}

export default AboutPage
