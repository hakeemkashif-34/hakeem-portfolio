import { useRef, useState } from 'react'
import type { Project } from '../../content/types'
import { projectsPage } from '../../content/projects'
import PlaceholderImage from '../../components/ui/PlaceholderImage'
import PlayIcon from '../../components/ui/PlayIcon'
import { site } from '../../content/site'

/**
 * A project card's media. With an MP4: its still frame and a play button; clicking plays it in the card, with sound and controls
 * (it never plays on its own). With a YouTube link: the thumbnail and a play button that open the video on YouTube in a new tab.
 * Without a video: the image, then a coloured placeholder.
 */
function ProjectPreview({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const label = `${project.name} ${projectsPage.previewLabel}`

  if (!project.video && !project.youtube) {
    return <PlaceholderImage src={project.image} name={project.name} alt={label} shape="preview" />
  }

  const play = () => {
    setPlaying(true)
    const video = videoRef.current
    if (!video) return
    video.muted = false
    void video.play().catch(() => {})
    video.focus()
  }

  const playButton = !playing && (
    <button type="button" className="play-button project-video__play" onClick={play}>
      <PlayIcon />
      <span className="visually-hidden">
        {projectsPage.playVideo}: {project.name}
      </span>
    </button>
  )

  if (project.youtube) {
    return (
      <a className="project-video project-video--link" href={project.youtube} target="_blank" rel="noopener">
        {project.image && <img className="project-video__media project-video__thumb" src={project.image} alt="" />}
        <span className="play-button project-video__play" aria-hidden="true">
          <PlayIcon />
        </span>
        <span className="visually-hidden">
          {site.ui.watchVideo}: {project.name} {site.ui.opensInNewTab}
        </span>
      </a>
    )
  }

  return (
    <div className={`project-video${playing ? ' is-playing' : ''}`}>
      {/* The still frame, blurred, fills the space beside a tall video. */}
      {project.image && <img className="project-video__backdrop" src={project.image} alt="" aria-hidden="true" />}
      <video
        ref={videoRef}
        className="project-video__media"
        src={project.video}
        poster={project.image}
        controls={playing}
        playsInline
        preload="none"
        aria-label={label}
      />
      {playButton}
    </div>
  )
}

export default ProjectPreview
