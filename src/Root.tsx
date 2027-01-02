// Registers the video chosen by the VIDEO env var (render.command asks). Story = src/videos/<VIDEO>/.
import {Composition} from 'remotion';
import {Video, TOTAL} from './engine/render/Video';
export const Root = () => (<>
  <Composition id="Video" component={Video} durationInFrames={TOTAL} fps={30} width={process.env.VIDEO==='59_mandarin'?1920:1080} height={process.env.VIDEO==='59_mandarin'?1080:1920} />
  <Composition id="Preview" component={Video} durationInFrames={TOTAL} fps={30} width={process.env.VIDEO==='59_mandarin'?960:540} height={process.env.VIDEO==='59_mandarin'?540:960} />
</>);
