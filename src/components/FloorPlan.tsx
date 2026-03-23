import { getRoomsByFloor, getRoomById } from '@/lib/hospitalData';
import { useMemo } from 'react';

import floor1Img from '@/assets/floor1.jpeg';
import floor2Img from '@/assets/floor2.jpeg';
import floor3Img from '@/assets/floor3.jpeg';
import floor4Img from '@/assets/floor4.jpeg';

const floorImages: Record<number, string> = {
  1: floor1Img,
  2: floor2Img,
  3: floor3Img,
  4: floor4Img,
};

interface FloorPlanProps {
  floor: number;
  pathRoomIds: string[];
  fromId?: string;
  toId?: string;
}

export default function FloorPlan({ floor, pathRoomIds, fromId, toId }: FloorPlanProps) {
  const pathRoomsOnFloor = pathRoomIds
    .map(id => getRoomById(id))
    .filter(r => r && r.floor === floor) as NonNullable<ReturnType<typeof getRoomById>>[];

  const pathD = useMemo(() => {
    if (pathRoomsOnFloor.length < 2) return '';
    return pathRoomsOnFloor
      .map((r, i) => `${i === 0 ? 'M' : 'L'} ${r.x} ${r.y}`)
      .join(' ');
  }, [pathRoomsOnFloor]);

  const fromRoom = fromId ? getRoomById(fromId) : null;
  const toRoom = toId ? getRoomById(toId) : null;

  return (
    <div className="bg-muted/50 rounded-2xl overflow-hidden border border-border">
      <svg viewBox="0 0 1408 768" className="w-full h-auto" style={{ minHeight: 180 }}>
        {/* Floor plan image background */}
        <image
          href={floorImages[floor]}
          x="0"
          y="0"
          width="1408"
          height="768"
          preserveAspectRatio="xMidYMid meet"
        />

        {/* Semi-transparent overlay for better path visibility */}
        <rect width="1408" height="768" fill="white" opacity="0.15" />

        {/* Dashed animated path */}
        {pathD && (
          <path
            d={pathD}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth={6}
            strokeDasharray="14 10"
            className="animate-dash"
            strokeLinecap="round"
          />
        )}

        {/* From marker — pulsing green dot */}
        {fromRoom && fromRoom.floor === floor && (
          <g>
            <circle cx={fromRoom.x} cy={fromRoom.y} r={24} fill="hsl(var(--medgo-green))" opacity={0.25} className="animate-pulse-ring" />
            <circle cx={fromRoom.x} cy={fromRoom.y} r={10} fill="hsl(var(--medgo-green))" stroke="white" strokeWidth={3} />
          </g>
        )}

        {/* To marker — red pin */}
        {toRoom && toRoom.floor === floor && (
          <g>
            <circle cx={toRoom.x} cy={toRoom.y} r={20} fill="hsl(var(--destructive))" opacity={0.2} className="animate-pulse-ring" />
            <path
              d={`M${toRoom.x} ${toRoom.y - 12} l-10-18 a14 14 0 1 1 20 0 z`}
              fill="hsl(var(--destructive))"
              stroke="white"
              strokeWidth={2}
            />
            <circle cx={toRoom.x} cy={toRoom.y - 36} r={5} fill="white" />
          </g>
        )}
      </svg>
    </div>
  );
}
