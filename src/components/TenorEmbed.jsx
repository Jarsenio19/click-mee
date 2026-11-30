
import { useEffect } from 'react'

const TenorEmbed = ({ postId, aspectRatio = '1' }) => {
  useEffect(() => {
    const oldScript = document.getElementById('tenor-embed-script')

    if (oldScript) {
      oldScript.remove()
    }

    const script = document.createElement('script')
    script.id = 'tenor-embed-script'
    script.src = 'https://tenor.com/embed.js'
    script.async = true

    document.body.appendChild(script)

    return () => {
      script.remove()
    }
  }, [postId])

  return (
    <div
      className="tenor-gif-embed"
      data-postid={postId}
      data-share-method="host"
      data-aspect-ratio={aspectRatio}
      data-width="100%"
    >
      <a href={`https://tenor.com/view/gif-${postId}`}>
        View GIF on Tenor
      </a>
    </div>
  )
}

export default TenorEmbed
