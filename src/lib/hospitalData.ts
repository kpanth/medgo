export interface Room {
  id: string;
  name: string;
  floor: number;
  category: string;
  x: number; // SVG position
  y: number;
  color?: string;
}

export interface NavEdge {
  from: string;
  to: string;
  distance: number; // meters
}

export const floorNames: Record<number, string> = {
  1: 'Ground Floor',
  2: 'Floor 2 - Specialty Clinics',
  3: 'Floor 3 - Inpatient Wards',
  4: 'Floor 4 - Surgical Suite & ICU',
};

export const rooms: Room[] = [
  // ── Ground Floor (coordinates mapped to 1408×768 blueprint) ──
  { id: 'main-entrance', name: 'Main Entrance', floor: 1, category: 'general', x: 700, y: 720 },
  { id: 'reception', name: 'Reception / Lobby', floor: 1, category: 'general', x: 600, y: 620 },
  { id: 'registration', name: 'Registration', floor: 1, category: 'admin', x: 540, y: 460 },
  { id: 'outpatient-pharmacy', name: 'Outpatient Pharmacy', floor: 1, category: 'pharmacy', x: 420, y: 340 },
  { id: 'xray', name: 'X-Ray', floor: 1, category: 'radiology', x: 220, y: 280 },
  { id: 'ct-scan', name: 'CT Scan', floor: 1, category: 'radiology', x: 310, y: 280 },
  { id: 'mri-1', name: 'MRI (Room 1)', floor: 1, category: 'radiology', x: 80, y: 350 },
  { id: 'mri-2', name: 'MRI (Room 2)', floor: 1, category: 'radiology', x: 80, y: 450 },
  { id: 'imaging-radiology', name: 'Imaging / Radiology', floor: 1, category: 'radiology', x: 180, y: 370 },
  { id: 'cafeteria', name: 'Main Cafeteria', floor: 1, category: 'general', x: 320, y: 620 },
  { id: 'meditation-1', name: 'Meditation Room 1', floor: 1, category: 'general', x: 80, y: 570 },
  { id: 'meditation-2', name: 'Meditation Room 2', floor: 1, category: 'general', x: 80, y: 650 },
  { id: 'emergency', name: 'Emergency Dept', floor: 1, category: 'emergency', x: 1260, y: 310 },
  { id: 'triage', name: 'Triage', floor: 1, category: 'emergency', x: 1220, y: 180 },
  { id: 'trauma-bay-g1', name: 'Trauma Bay', floor: 1, category: 'emergency', x: 1100, y: 180 },
  { id: 'ambulance-bay', name: 'Ambulance Bay', floor: 1, category: 'emergency', x: 1340, y: 120 },
  { id: 'nursing-station-g', name: 'Nursing Station', floor: 1, category: 'general', x: 1180, y: 490 },
  { id: 'admin-120', name: 'Admin Office 120', floor: 1, category: 'admin', x: 580, y: 310 },
  { id: 'admin-121', name: 'Admin Office 121', floor: 1, category: 'admin', x: 670, y: 310 },
  { id: 'elevator-g', name: 'Elevators', floor: 1, category: 'elevator', x: 850, y: 390 },
  { id: 'stairwell-g', name: 'Stairwell', floor: 1, category: 'stairs', x: 880, y: 260 },
  { id: 'toilet-g', name: 'Public Toilets', floor: 1, category: 'general', x: 810, y: 590 },
  { id: 'info-kiosk-g', name: 'Information Kiosk', floor: 1, category: 'general', x: 690, y: 640 },
  { id: 'waiting-g', name: 'Waiting Area', floor: 1, category: 'general', x: 810, y: 640 },
  { id: 'corridor-g1', name: 'Main Corridor (G-West)', floor: 1, category: 'corridor', x: 350, y: 195 },
  { id: 'corridor-g2', name: 'Main Corridor (G-Center)', floor: 1, category: 'corridor', x: 620, y: 195 },
  { id: 'corridor-g3', name: 'Corridor (G-South)', floor: 1, category: 'corridor', x: 500, y: 530 },
  { id: 'exam-rm-101', name: 'Exam Room 101', floor: 1, category: 'exam', x: 950, y: 650 },
  { id: 'exam-rm-102', name: 'Exam Room 102', floor: 1, category: 'exam', x: 1030, y: 650 },
  { id: 'exam-rm-103', name: 'Exam Room 103', floor: 1, category: 'exam', x: 1110, y: 650 },
  { id: 'exam-rm-104', name: 'Exam Room 104', floor: 1, category: 'exam', x: 1190, y: 650 },
  { id: 'exam-rm-105', name: 'Exam Room 105', floor: 1, category: 'exam', x: 1270, y: 650 },

  // ── Floor 2 – Specialty Clinics ──
  { id: 'neurology', name: 'Neurology', floor: 2, category: 'specialty', x: 160, y: 120 },
  { id: 'gastroenterology', name: 'Gastroenterology', floor: 2, category: 'specialty', x: 280, y: 120 },
  { id: 'cardiology', name: 'Cardiology Wing', floor: 2, category: 'specialty', x: 380, y: 310 },
  { id: 'ecg-echo', name: 'ECG & Echo Labs', floor: 2, category: 'specialty', x: 220, y: 340 },
  { id: 'pacemaker-clinic-1', name: 'Pacemaker Clinic 1', floor: 2, category: 'specialty', x: 160, y: 440 },
  { id: 'pacemaker-clinic-2', name: 'Pacemaker Clinic 2', floor: 2, category: 'specialty', x: 400, y: 440 },
  { id: 'oncology', name: 'Oncology Center', floor: 2, category: 'specialty', x: 580, y: 360 },
  { id: 'chemo', name: 'Chemotherapy Day Units', floor: 2, category: 'specialty', x: 560, y: 280 },
  { id: 'endoscopy', name: 'Endoscopy & Day Surgery', floor: 2, category: 'specialty', x: 1320, y: 130 },
  { id: 'consultant-suites-2', name: 'Consultant Suites', floor: 2, category: 'specialty', x: 680, y: 300 },
  { id: 'auditorium', name: 'Auditorium & Conference Center', floor: 2, category: 'general', x: 280, y: 620 },
  { id: 'opd-registration', name: 'Outpatient Registration', floor: 2, category: 'admin', x: 600, y: 610 },
  { id: 'preop-holding', name: 'Pre-Op Holding', floor: 2, category: 'surgical', x: 1200, y: 240 },
  { id: 'recovery-bay-2', name: 'Recovery Bay', floor: 2, category: 'surgical', x: 1250, y: 400 },
  { id: 'sterilization', name: 'Sterilization Services', floor: 2, category: 'general', x: 1220, y: 500 },
  { id: 'elevator-2', name: 'Elevators', floor: 2, category: 'elevator', x: 850, y: 390 },
  { id: 'stairwell-2', name: 'Stairwell', floor: 2, category: 'stairs', x: 880, y: 260 },
  { id: 'corridor-2a', name: 'Main Corridor (F2-West)', floor: 2, category: 'corridor', x: 350, y: 195 },
  { id: 'corridor-2b', name: 'Main Corridor (F2-Center)', floor: 2, category: 'corridor', x: 620, y: 195 },

  // ── Floor 3 – Inpatient Wards ──
  { id: 'ward-a', name: 'Ward A (Medical)', floor: 3, category: 'ward', x: 200, y: 360 },
  { id: 'ward-b', name: 'Ward B (Surgical)', floor: 3, category: 'ward', x: 1280, y: 120 },
  { id: 'nursing-3a', name: 'Nursing Station 3A', floor: 3, category: 'general', x: 620, y: 280 },
  { id: 'nursing-3b', name: 'Nursing Station 3B', floor: 3, category: 'general', x: 620, y: 440 },
  { id: 'physio', name: 'Physiotherapy & Rehab Gym', floor: 3, category: 'general', x: 260, y: 630 },
  { id: 'family-lounge', name: 'Family Lounge & Waiting', floor: 3, category: 'general', x: 600, y: 610 },
  { id: 'isolation-rooms-3', name: 'Isolation Rooms', floor: 3, category: 'ward', x: 350, y: 440 },
  { id: 'procedure-rooms', name: 'Procedure Rooms 314-325', floor: 3, category: 'surgical', x: 1220, y: 350 },
  { id: 'recovery-bay-3', name: 'Recovery Bay', floor: 3, category: 'surgical', x: 1200, y: 430 },
  { id: 'med-gas-room', name: 'Medical Gas Room', floor: 3, category: 'general', x: 1200, y: 500 },
  { id: 'linen-store', name: 'Linen Store', floor: 3, category: 'general', x: 140, y: 460 },
  { id: 'staff-lounge-3', name: 'Staff Lounge', floor: 3, category: 'general', x: 400, y: 370 },
  { id: 'elevator-3', name: 'Elevators', floor: 3, category: 'elevator', x: 850, y: 390 },
  { id: 'stairwell-3', name: 'Stairwell', floor: 3, category: 'stairs', x: 880, y: 260 },
  { id: 'corridor-3a', name: 'Main Corridor (F3)', floor: 3, category: 'corridor', x: 500, y: 195 },

  // ── Floor 4 – Surgical Suite & ICU ──
  { id: 'icu', name: 'ICU', floor: 4, category: 'icu', x: 300, y: 180 },
  { id: 'icu-nursing', name: 'ICU Nursing Station', floor: 4, category: 'icu', x: 250, y: 370 },
  { id: 'icu-misting', name: 'ICU Misting Room', floor: 4, category: 'icu', x: 310, y: 460 },
  { id: 'ot-1', name: 'Operating Theater OT1', floor: 4, category: 'surgical', x: 1180, y: 100 },
  { id: 'ot-2', name: 'Operating Theater OT2', floor: 4, category: 'surgical', x: 1320, y: 100 },
  { id: 'ot-3', name: 'Operating Theater OT3', floor: 4, category: 'surgical', x: 1320, y: 310 },
  { id: 'ot-4', name: 'Operating Theater OT4', floor: 4, category: 'surgical', x: 1320, y: 400 },
  { id: 'ot-5', name: 'Operating Theater OT5', floor: 4, category: 'surgical', x: 1320, y: 490 },
  { id: 'pacu', name: 'Post-Anesthesia Care Unit', floor: 4, category: 'surgical', x: 620, y: 370 },
  { id: 'recovery-bays-4', name: 'Recovery Bays', floor: 4, category: 'surgical', x: 650, y: 280 },
  { id: 'anaesthesia-wr', name: 'Anaesthesia Workroom', floor: 4, category: 'surgical', x: 1150, y: 250 },
  { id: 'sterile-stores', name: 'Sterile Stores', floor: 4, category: 'surgical', x: 1340, y: 200 },
  { id: 'cssd', name: 'CSSD', floor: 4, category: 'general', x: 1250, y: 610 },
  { id: 'blood-bank', name: 'Blood Bank', floor: 4, category: 'general', x: 180, y: 610 },
  { id: 'surgical-lounge', name: 'Surgical Staff Lounge', floor: 4, category: 'general', x: 360, y: 610 },
  { id: 'scrub-sinks-4', name: 'Scrub Sinks', floor: 4, category: 'surgical', x: 1130, y: 340 },
  { id: 'elevator-4', name: 'Elevators', floor: 4, category: 'elevator', x: 850, y: 390 },
  { id: 'stairwell-4', name: 'Stairwell', floor: 4, category: 'stairs', x: 880, y: 260 },
  { id: 'corridor-4a', name: 'Main Corridor (F4)', floor: 4, category: 'corridor', x: 500, y: 195 },
];

// Navigation graph edges with distances in meters
export const edges: NavEdge[] = [
  // Ground floor connectivity
  { from: 'main-entrance', to: 'reception', distance: 15 },
  { from: 'reception', to: 'corridor-g3', distance: 10 },
  { from: 'reception', to: 'info-kiosk-g', distance: 5 },
  { from: 'corridor-g3', to: 'cafeteria', distance: 12 },
  { from: 'corridor-g3', to: 'registration', distance: 15 },
  { from: 'registration', to: 'corridor-g2', distance: 10 },
  { from: 'corridor-g2', to: 'corridor-g1', distance: 20 },
  { from: 'corridor-g2', to: 'admin-120', distance: 8 },
  { from: 'corridor-g2', to: 'admin-121', distance: 10 },
  { from: 'corridor-g2', to: 'elevator-g', distance: 15 },
  { from: 'corridor-g2', to: 'stairwell-g', distance: 18 },
  { from: 'corridor-g1', to: 'outpatient-pharmacy', distance: 12 },
  { from: 'corridor-g1', to: 'xray', distance: 15 },
  { from: 'corridor-g1', to: 'ct-scan', distance: 18 },
  { from: 'corridor-g1', to: 'imaging-radiology', distance: 20 },
  { from: 'imaging-radiology', to: 'mri-1', distance: 8 },
  { from: 'imaging-radiology', to: 'mri-2', distance: 10 },
  { from: 'corridor-g1', to: 'meditation-1', distance: 25 },
  { from: 'meditation-1', to: 'meditation-2', distance: 8 },
  { from: 'elevator-g', to: 'emergency', distance: 20 },
  { from: 'emergency', to: 'triage', distance: 5 },
  { from: 'emergency', to: 'trauma-bay-g1', distance: 8 },
  { from: 'triage', to: 'ambulance-bay', distance: 15 },
  { from: 'emergency', to: 'nursing-station-g', distance: 12 },
  { from: 'corridor-g3', to: 'toilet-g', distance: 10 },
  { from: 'corridor-g3', to: 'waiting-g', distance: 12 },
  { from: 'waiting-g', to: 'exam-rm-101', distance: 5 },
  { from: 'exam-rm-101', to: 'exam-rm-102', distance: 3 },
  { from: 'exam-rm-102', to: 'exam-rm-103', distance: 3 },
  { from: 'exam-rm-103', to: 'exam-rm-104', distance: 3 },
  { from: 'exam-rm-104', to: 'exam-rm-105', distance: 3 },

  // Floor 2 connectivity
  { from: 'elevator-2', to: 'corridor-2b', distance: 10 },
  { from: 'corridor-2b', to: 'corridor-2a', distance: 20 },
  { from: 'corridor-2b', to: 'stairwell-2', distance: 8 },
  { from: 'corridor-2a', to: 'neurology', distance: 12 },
  { from: 'corridor-2a', to: 'gastroenterology', distance: 15 },
  { from: 'corridor-2a', to: 'cardiology', distance: 10 },
  { from: 'corridor-2a', to: 'ecg-echo', distance: 18 },
  { from: 'ecg-echo', to: 'pacemaker-clinic-1', distance: 10 },
  { from: 'corridor-2a', to: 'pacemaker-clinic-2', distance: 22 },
  { from: 'corridor-2b', to: 'oncology', distance: 10 },
  { from: 'corridor-2b', to: 'chemo', distance: 12 },
  { from: 'corridor-2b', to: 'consultant-suites-2', distance: 8 },
  { from: 'corridor-2b', to: 'endoscopy', distance: 30 },
  { from: 'corridor-2a', to: 'auditorium', distance: 25 },
  { from: 'corridor-2b', to: 'opd-registration', distance: 20 },
  { from: 'elevator-2', to: 'preop-holding', distance: 18 },
  { from: 'preop-holding', to: 'recovery-bay-2', distance: 10 },
  { from: 'recovery-bay-2', to: 'sterilization', distance: 8 },

  // Floor 3 connectivity
  { from: 'elevator-3', to: 'corridor-3a', distance: 12 },
  { from: 'corridor-3a', to: 'stairwell-3', distance: 8 },
  { from: 'corridor-3a', to: 'ward-a', distance: 20 },
  { from: 'corridor-3a', to: 'nursing-3a', distance: 10 },
  { from: 'nursing-3a', to: 'nursing-3b', distance: 15 },
  { from: 'corridor-3a', to: 'ward-b', distance: 30 },
  { from: 'corridor-3a', to: 'staff-lounge-3', distance: 12 },
  { from: 'staff-lounge-3', to: 'isolation-rooms-3', distance: 8 },
  { from: 'ward-a', to: 'linen-store', distance: 10 },
  { from: 'corridor-3a', to: 'physio', distance: 25 },
  { from: 'corridor-3a', to: 'family-lounge', distance: 22 },
  { from: 'elevator-3', to: 'procedure-rooms', distance: 18 },
  { from: 'procedure-rooms', to: 'recovery-bay-3', distance: 8 },
  { from: 'recovery-bay-3', to: 'med-gas-room', distance: 5 },

  // Floor 4 connectivity
  { from: 'elevator-4', to: 'corridor-4a', distance: 12 },
  { from: 'corridor-4a', to: 'stairwell-4', distance: 8 },
  { from: 'corridor-4a', to: 'icu', distance: 15 },
  { from: 'icu', to: 'icu-nursing', distance: 10 },
  { from: 'icu-nursing', to: 'icu-misting', distance: 8 },
  { from: 'corridor-4a', to: 'pacu', distance: 15 },
  { from: 'pacu', to: 'recovery-bays-4', distance: 10 },
  { from: 'corridor-4a', to: 'anaesthesia-wr', distance: 25 },
  { from: 'anaesthesia-wr', to: 'ot-1', distance: 10 },
  { from: 'anaesthesia-wr', to: 'ot-2', distance: 12 },
  { from: 'anaesthesia-wr', to: 'scrub-sinks-4', distance: 5 },
  { from: 'scrub-sinks-4', to: 'ot-3', distance: 10 },
  { from: 'ot-3', to: 'ot-4', distance: 8 },
  { from: 'ot-4', to: 'ot-5', distance: 8 },
  { from: 'anaesthesia-wr', to: 'sterile-stores', distance: 10 },
  { from: 'corridor-4a', to: 'blood-bank', distance: 25 },
  { from: 'corridor-4a', to: 'surgical-lounge', distance: 20 },
  { from: 'elevator-4', to: 'cssd', distance: 22 },

  // Inter-floor elevator connections
  { from: 'elevator-g', to: 'elevator-2', distance: 30 },
  { from: 'elevator-2', to: 'elevator-3', distance: 30 },
  { from: 'elevator-3', to: 'elevator-4', distance: 30 },
  { from: 'elevator-g', to: 'elevator-3', distance: 60 },
  { from: 'elevator-g', to: 'elevator-4', distance: 90 },
  { from: 'elevator-2', to: 'elevator-4', distance: 60 },

  // Inter-floor stairwell connections
  { from: 'stairwell-g', to: 'stairwell-2', distance: 40 },
  { from: 'stairwell-2', to: 'stairwell-3', distance: 40 },
  { from: 'stairwell-3', to: 'stairwell-4', distance: 40 },
];

// Dijkstra's shortest path
export function findShortestPath(fromId: string, toId: string): { path: string[]; distance: number } {
  const adj: Record<string, { to: string; dist: number }[]> = {};
  for (const e of edges) {
    if (!adj[e.from]) adj[e.from] = [];
    if (!adj[e.to]) adj[e.to] = [];
    adj[e.from].push({ to: e.to, dist: e.distance });
    adj[e.to].push({ to: e.from, dist: e.distance });
  }

  const dist: Record<string, number> = {};
  const prev: Record<string, string | null> = {};
  const visited = new Set<string>();

  for (const r of rooms) {
    dist[r.id] = Infinity;
    prev[r.id] = null;
  }
  dist[fromId] = 0;

  while (true) {
    let u: string | null = null;
    let minD = Infinity;
    for (const id in dist) {
      if (!visited.has(id) && dist[id] < minD) {
        minD = dist[id];
        u = id;
      }
    }
    if (u === null || u === toId) break;
    visited.add(u);
    for (const edge of adj[u] || []) {
      const alt = dist[u] + edge.dist;
      if (alt < dist[edge.to]) {
        dist[edge.to] = alt;
        prev[edge.to] = u;
      }
    }
  }

  const path: string[] = [];
  let cur: string | null = toId;
  while (cur) {
    path.unshift(cur);
    cur = prev[cur];
  }
  
  if (path[0] !== fromId) return { path: [], distance: 0 };
  return { path, distance: dist[toId] };
}

export interface NavStep {
  instruction: string;
  direction: 'straight' | 'left' | 'right' | 'elevator' | 'stairs' | 'arrive';
  distance: number;
  fromFloor: number;
  toFloor: number;
}

export function generateSteps(path: string[]): NavStep[] {
  if (path.length < 2) return [];
  const steps: NavStep[] = [];
  const roomMap = Object.fromEntries(rooms.map(r => [r.id, r]));

  let i = 0;
  while (i < path.length - 1) {
    const current = roomMap[path[i]];
    const next = roomMap[path[i + 1]];
    if (!current || !next) { i++; continue; }

    // Find edge distance
    const edge = edges.find(e => 
      (e.from === path[i] && e.to === path[i+1]) || 
      (e.to === path[i] && e.from === path[i+1])
    );
    const dist = edge?.distance || 10;

    if (next.category === 'elevator' && current.floor !== next.floor) {
      steps.push({
        instruction: `Take elevator to Floor ${next.floor}`,
        direction: 'elevator',
        distance: dist,
        fromFloor: current.floor,
        toFloor: next.floor,
      });
    } else if (next.category === 'stairs' && current.floor !== next.floor) {
      steps.push({
        instruction: `Take stairs to Floor ${next.floor}`,
        direction: 'stairs',
        distance: dist,
        fromFloor: current.floor,
        toFloor: next.floor,
      });
    } else if (next.category === 'corridor') {
      steps.push({
        instruction: `Walk along ${next.name} for ${dist}m`,
        direction: 'straight',
        distance: dist,
        fromFloor: current.floor,
        toFloor: next.floor,
      });
    } else if (i === path.length - 2) {
      steps.push({
        instruction: `Arrive at ${next.name}`,
        direction: 'arrive',
        distance: dist,
        fromFloor: current.floor,
        toFloor: next.floor,
      });
    } else {
      // Determine direction from x coordinates
      const dx = next.x - current.x;
      const dir: 'left' | 'right' | 'straight' = dx < -50 ? 'left' : dx > 50 ? 'right' : 'straight';
      steps.push({
        instruction: `${dir === 'left' ? 'Turn left' : dir === 'right' ? 'Turn right' : 'Walk straight'} towards ${next.name} (${dist}m)`,
        direction: dir,
        distance: dist,
        fromFloor: current.floor,
        toFloor: next.floor,
      });
    }
    i++;
  }
  return steps;
}

export function getRoomById(id: string): Room | undefined {
  return rooms.find(r => r.id === id);
}

export function getRoomsByFloor(floor: number): Room[] {
  return rooms.filter(r => r.floor === floor && r.category !== 'corridor');
}

export const departmentCards = [
  { id: 'emergency', name: 'Emergency', floor: 'GROUND FLOOR', color: 'bg-medgo-red', icon: '🚨' },
  { id: 'opd-registration', name: 'OPD', floor: '1ST & 2ND FLOOR', color: 'bg-medgo-blue', icon: '🏥' },
  { id: 'imaging-radiology', name: 'Radiology', floor: 'GROUND FLOOR', color: 'bg-medgo-purple', icon: '📡' },
  { id: 'outpatient-pharmacy', name: 'Pharmacy', floor: 'GROUND FLOOR', color: 'bg-medgo-orange', icon: '💊' },
  { id: 'icu', name: 'ICU', floor: '4TH FLOOR', color: 'bg-medgo-dark-red', icon: '🫀' },
  { id: 'cardiology', name: 'Cardiology', floor: '2ND FLOOR', color: 'bg-medgo-green', icon: '❤️' },
];
