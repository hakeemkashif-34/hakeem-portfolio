import { useRef, useState } from 'react'
import type { Project } from '../../content/types'
import { projectsPage } from '../../content/projects'
import PlaceholderImage from '../../components/ui/PlaceholderImage'

/**
 * The top of a project card. With a video: its still frame and a large play button.
 * Clicking plays it with sound and controls (it never plays on its own).
 * Without a video: the image, then a coloured placeholder.
 */
function ProjectPreview({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  if (!project.video) {
    return <PlaceholderImage src={project.image} name={project.name} alt={`${project.name} ${projectsPage.previewLabel}`} shape="preview" />
  }

  const play = () => {
    setPlaying(true)
    const video = videoRef.current
    if (!video) return
    video.muted = false
    void video.play().catch(() => {})
    video.focus()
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
        aria-label={`${project.name} ${projectsPage.previewLabel}`}
      />
      {!playing && (
        <button type="button" className="project-video__play" onClick={play}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
          </svg>
          <span className="visually-hidden">
            {projectsPage.playVideo}: {project.name}
          </span>
        </button>
      )}
    </div>
  )
}

export default ProjectPreview
