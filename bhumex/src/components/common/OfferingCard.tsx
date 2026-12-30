import { Link } from 'react-router-dom';
import type { Offering } from '../../types/offering';
import { image } from '../../utils/image';

export default function OfferingCard({ item, to }: { item: Offering; to: string }) {
  return (
    <Link className="offering" to={to}>
      <img src={image(item.image)} alt="" loading="lazy" />
      <h3>{item.title}</h3>
      <p>{item.text}</p>
    </Link>
  );
}
