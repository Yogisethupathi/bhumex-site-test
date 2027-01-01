import { memo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Property } from '../../types/property';
import { image } from '../../utils/image';
import LearnMoreButton from '../common/LearnMoreButton';

const PropertyCard = memo(function PropertyCard({ property: p, index }: { property: Property; index?: number }) {
  const navigate = useNavigate();
  const [imgFailed, setImgFailed] = useState(false);
  const num = index !== undefined ? String(index + 1).padStart(2, '0') : null;

  return (
    <article className="dwell-card">
      <div className="dwell-card__top">
        <div className="dwell-card__thumb">
          {p.image && !imgFailed
            ? <img src={image(p.image)} alt={`Conceptual aerial view of ${p.name}`} width={400} height={300} loading="lazy" decoding="async" onError={() => setImgFailed(true)} />
            : <div className="dwell-card__noimg">{p.acres}</div>}
        </div>
        {num && <span className="dwell-card__num">{num}</span>}
      </div>

      <div className="dwell-card__body">
        <h3>{p.name}</h3>
        <p className="dwell-card__meta"><b>{p.acres} acres</b> · {p.type}</p>
        <p className="dwell-card__note">{p.note}</p>
        <p className="dwell-card__price">{p.price}</p>
        <div className="dwell-card__cta">
          <LearnMoreButton
            label="Enquire about this site"
            onClick={() => navigate(`/site/${encodeURIComponent(p.name.toLowerCase())}`)}
          />
        </div>
      </div>
    </article>
  );
});

export default PropertyCard;
