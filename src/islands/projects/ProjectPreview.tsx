import { useEffect, useRef, useState } from 'react'
import type { Project } from '../../content/types'
import { projectsPage } from '../../content/projects'
import PlaceholderImage from '../../components/ui/PlaceholderImage'
import ProjectPlaceholder from './ProjectPlaceholder'
import PlayIcon from '../../components/ui/PlayIcon'
import { site } from '../../content/site'

/**
 * A project card's media. With an MP4: its still frame and a play button; clicking plays it in the card, with sound and controls
 * (it never plays on its own). With a YouTube link: the thumbnail and a play button that open the video on YouTube in a new tab.
 * Without a video: the image, or a drawn placeholder until a photo is added.
 */
function ProjectPreview({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const blobUrl = useRef<string | null>(null)
  const label = `${project.name} ${projectsPage.previewLabel}`

  // Free the downloaded copy when the card goes away.
  useEffect(() => () => {
    if (blobUrl.current) URL.revokeObjectURL(blobUrl.current)
  }, [])

  if (!project.video && !project.youtube) {
    if (!project.image) return <ProjectPlaceholder />
    if (project.showWholeImage) {
      return (
        <div className="project-video">
          <img className="project-video__backdrop" src={project.image} alt="" aria-hidden="true" loading="lazy" />
          <img className="project-video__media" src={project.image} alt={label} loading="lazy" />
        </div>
      )
    }
    return <PlaceholderImage src={project.image} name={project.name} alt={label} shape="preview" />
  }

  const play = () => {
    setPlaying(true)
    const video = videoRef.current
    if (!video) return
    video.muted = false
    void video.play().catch(() => {})
    video.focus()
    if (project.video) void loadSeekable(video, project.video)
  }

  // Cloudflare serves files without byte ranges, so the browser can't seek a streamed video.
  // A full local copy can be seeked anywhere, so swap to one once it has downloaded.
  const loadSeekable = async (video: HTMLVideoElement, src: string) => {
    if (blobUrl.current) return
    try {
      const response = await fetch(src)
      if (!response.ok) return
      blobUrl.current = URL.createObjectURL(await response.blob())
    } catch {
      return
    }
    const time = video.currentTime
    const paused = video.paused
    video.src = blobUrl.current
    video.currentTime = time
    if (!paused) void video.play().catch(() => {})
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
