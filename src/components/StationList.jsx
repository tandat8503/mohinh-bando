import StationCard from './StationCard';
import EmptyState from './EmptyState';

export default function StationList({ stations, selectedStationId, onSelectStation }) {
  if (stations.length === 0) {
    return <EmptyState type="no-results" />;
  }

  return (
    <div className="station-list">
      {stations.map((station, index) => (
        <StationCard 
          key={station.id} 
          station={station} 
          isNearest={index === 0 && station.distance !== undefined}
          isSelected={station.id === selectedStationId}
          onClick={onSelectStation}
        />
      ))}
    </div>
  );
}
