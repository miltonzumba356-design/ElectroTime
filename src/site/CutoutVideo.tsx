import { useEffect, useRef, useState } from 'react'

const vertex = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'
const fragment = `precision mediump float;varying vec2 v;uniform sampler2D t;void main(){
  vec3 c=texture2D(t,vec2(v.x,v.y*.5)).rgb;
  float a=smoothstep(.06,.94,texture2D(t,vec2(v.x,min(.5+v.y*.5+.002,.999))).r);
  gl_FragColor=vec4(c*a,a);}`

/**
 * Vídeo sem fundo. O ficheiro traz a cor na metade de cima e o recorte na de baixo;
 * o WebGL junta as duas, o que funciona em todos os browsers (Safari incluído).
 * Sem WebGL, ou com movimento reduzido, fica a imagem parada.
 */
export function CutoutVideo({ name, alt, width, height, className }: { name: string; alt: string; width: number; height: number; className: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = canvas.current!
    const gl = el.getContext('webgl', { premultipliedAlpha: true })
    if (!gl) return

    const program = gl.createProgram()
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'p')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    for (const [key, value] of [
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    ]) gl.texParameteri(gl.TEXTURE_2D, key, value)

    const video = document.createElement('video')
    Object.assign(video, { src: `/media/cutouts/${name}.mp4`, muted: true, loop: true, playsInline: true })
    let frame = 0
    let last = -1
    const draw = () => {
      frame = requestAnimationFrame(draw)
      if (video.readyState < 2 || video.currentTime === last) return
      last = video.currentTime
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      setLive(true)
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) {
        video.play().catch(() => {})
        draw()
      } else video.pause()
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      video.pause()
      video.removeAttribute('src')
      video.load()
    }
  }, [name])

  return (
    <div className={`${className} cutout`} role="img" aria-label={alt} style={{ aspectRatio: `${width} / ${height}` }}>
      <img src={`/media/cutouts/${name}.webp`} alt="" width={width} height={height} style={{ opacity: live ? 0 : 1 }} />
      <canvas ref={canvas} width={width} height={height} style={{ opacity: live ? 1 : 0 }} />
    </div>
  )
}
