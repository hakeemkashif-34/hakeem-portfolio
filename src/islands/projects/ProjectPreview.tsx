import { useEffect, useRef, useState } from 'react'
import type { Project } from '../../content/types'
import { projectsPage } from '../../content/projects'
import { prefersReducedMotion } from '../../navigation/motion'
import Icon from '../../components/ui/Icon'
import PlaceholderImage from '../../components/ui/PlaceholderImage'

/**
 * The top of a project card. A video plays muted on a loop while it is on screen
 * ("Play with sound" turns the sound on and shows the controls). With reduced motion it waits for that button.
 * Without a video: the image, then a coloured placeholder.
 */
function ProjectPreview({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [withSound, setWithSound] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video || withSound || prefersReducedMotion()) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.4 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [withSound])

  if (!project.video) {
    return <PlaceholderImage src={project.image} name={project.name} alt={`${project.name} ${projectsPage.previewLabel}`} shape="preview" />
  }

  const playWithSound = () => {
    const video = videoRef.current
    if (!video) return
    setWithSound(true)
    video.muted = false
    video.controls = true
    void video.play().catch(() => {})
  }

  return (
    <div className="project-video">
      <video
        ref={videoRef}
        className="project-video__media"
        src={project.video}
        poster={project.image}
        muted
        loop={!withSound}
        playsInline
        preload="metadata"
        aria-label={`${project.name} ${projectsPage.previewLabel}`}
      />
      {!withSound && (
        <button type="button" className="project-video__sound" onClick={playWithSound}>
          <Icon name="video" />
          {projectsPage.playWithSound}
          <span className="visually-hidden">: {project.name}</span>
        </button>
      )}
    </div>
  )
}

export default ProjectPreview
