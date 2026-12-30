import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Select from '../common/Select';
import { filterProperties, sizes, types } from '../../utils/filterProperties';
import { paths } from '../../routes/paths';

export default function PropertyFinder() {
  const [type, setType] = useState('All types');
  const [size, setSize] = useState('Any size');
  const navigate = useNavigate();
  const search = () => navigate(`${paths.properties}?${new URLSearchParams({ type, size })}`);

  return (
    <div className="finder">
      <h2>Find your next site</h2>
      <Select label="Property type" value={type} options={types} onChange={setType} />
      <Select label="Land size" value={size} options={Object.keys(sizes)} onChange={setSize} />
      <button onClick={search}>Show {filterProperties(type, size).length} properties</button>
    </div>
  );
}
