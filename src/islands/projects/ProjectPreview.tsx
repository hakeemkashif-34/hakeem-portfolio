import { useRef, useState } from 'react'
import type { Project } from '../../content/types'
import { projectsPage } from '../../content/projects'
import PlaceholderImage from '../../components/ui/PlaceholderImage'
import PlayIcon from '../../components/ui/PlayIcon'

/** YouTube's privacy-enhanced embed: no cookies until the visitor plays the video. */
const youtubeEmbed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`

/**
 * The top of a project card. With a video (an MP4 or a YouTube id): its still frame and a large play button.
 * Clicking plays it in the card, with sound and controls (it never plays on its own).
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
      <div className={`project-video${playing ? ' is-playing' : ''}`}>
        {playing ? (
          <iframe
            className="project-video__media"
            src={youtubeEmbed(project.youtube)}
            title={label}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          project.image && <img className="project-video__media project-video__thumb" src={project.image} alt="" />
        )}
        {playButton}
      </div>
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
