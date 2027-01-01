import BhumeXHero from './BhumeXHero';
import { image } from '../../utils/image';

export default function Hero() {
  return (
    <BhumeXHero>
      <video
        className="hero-video"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster={image('hero')}
      >
        <source src={`${import.meta.env.BASE_URL}bhumex_ecr_web_720p.mp4`} type="video/mp4" />
      </video>
      <div className="hero-overlay" />
    </BhumeXHero>
  );
}
