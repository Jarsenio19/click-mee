
import { useEffect } from 'react'

const TenorEmbed = ({ postId, aspectRatio = '1' }) => {
  useEffect(() => {
    const scriptId = 'tenor-embed-script'

    const initializeTenor = () => {
      if (window.Tenor) {
        window.Tenor.init()
      }
    }

    let script = document.getElementById(scriptId)

    if (!script) {
      script = document.createElement('script')
      script.id = scriptId
      script.src = 'https://tenor.com/embed.js'
      script.async = true
      script.onload = initializeTenor
      document.body.appendChild(script)
    } else {
      initializeTenor()
    }

    return () => { }
  }, [postId])

  return (
    <div
      className="tenor-gif-embed"
      data-postid={postId}
      data-share-method="host"
      data-aspect-ratio={aspectRatio}
      data-width="100%"
    >
      <a href={`https://tenor.com/view/${postId}`}>
        View GIF on Tenor
      </a>
    </div>
  )
}

export default TenorEmbed
