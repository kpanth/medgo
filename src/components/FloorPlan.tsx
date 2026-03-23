import { useNav } from '@/lib/NavigationContext';
import { getRoomsByFloor, getRoomById, rooms } from '@/lib/hospitalData';
import { useState, useMemo } from 'react';

interface FloorPlanProps {
  floor: number;
  pathRoomIds: string[];
  fromId?: string;
  toId?: string;
}

export default function FloorPlan({ floor, pathRoomIds, fromId, toId }: FloorPlanProps) {
  const floorRooms = getRoomsByFloor(floor);
  const pathRoomsOnFloor = pathRoomIds
    .map(id => getRoomById(id))
    .filter(r => r && r.floor === floor) as NonNullable<ReturnType<typeof getRoomById>>[];

  // Build SVG path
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
      <svg viewBox="0 0 830 620" className="w-full h-auto" style={{ minHeight: 200 }}>
        {/* Background grid */}
        <defs>
          <pattern id={`grid-${floor}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="hsl(var(--border))" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="830" height="620" fill={`url(#grid-${floor})`} />

        {/* Room rectangles */}
        {floorRooms.map(room => {
          const isOnPath = pathRoomIds.includes(room.id);
          const isFrom = room.id === fromId;
          const isTo = room.id === toId;
          return (
            <g key={room.id}>
              <rect
                x={room.x - 28}
                y={room.y - 16}
                width={56}
                height={32}
                rx={6}
                fill={isTo ? 'hsl(var(--primary))' : isFrom ? 'hsl(var(--medgo-green))' : isOnPath ? 'hsl(var(--primary) / 0.15)' : 'hsl(var(--card))'}
                stroke={isOnPath ? 'hsl(var(--primary))' : 'hsl(var(--border))'}
                strokeWidth={isOnPath ? 1.5 : 0.5}
              />
              <text
                x={room.x}
                y={room.y + 1}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={room.name.length > 15 ? 5 : 6.5}
                fontWeight={isOnPath ? 600 : 400}
                fill={isTo || isFrom ? 'white' : 'hsl(var(--foreground))'}
              >
                {room.name.length > 20 ? room.name.slice(0, 18) + '…' : room.name}
              </text>
            </g>
          );
        })}

        {/* Dashed animated path */}
        {pathD && (
          <path
            d={pathD}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth={3}
            strokeDasharray="8 6"
            className="animate-dash"
            strokeLinecap="round"
          />
        )}

        {/* From marker */}
        {fromRoom && fromRoom.floor === floor && (
          <g>
            <circle cx={fromRoom.x} cy={fromRoom.y} r={14} fill="hsl(var(--medgo-green))" opacity={0.2} className="animate-pulse-ring" />
            <circle cx={fromRoom.x} cy={fromRoom.y} r={6} fill="hsl(var(--medgo-green))" />
          </g>
        )}

        {/* To marker */}
        {toRoom && toRoom.floor === floor && (
          <g>
            <circle cx={toRoom.x} cy={toRoom.y - 20} r={0} />
            <path
              d={`M${toRoom.x} ${toRoom.y - 8} l-6-10 a8 8 0 1 1 12 0 z`}
              fill="hsl(var(--destructive))"
            />
            <circle cx={toRoom.x} cy={toRoom.y - 22} r={3} fill="white" />
          </g>
        )}
      </svg>
    </div>
  );
}
