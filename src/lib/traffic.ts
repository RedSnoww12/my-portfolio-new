/**
 * Traffic on a closed loop, using the Intelligent Driver Model (Treiber, Hennecke & Helbing, 2000).
 * Distances are in vehicle lengths and times in seconds, so the model ignores the screen size.
 *
 * "Before" pairs a high density with sluggish drivers: the flow turns unstable and stop-and-go
 * waves appear without any obstacle, as they do on a real ring road.
 */
const TRAFFIC = {
  before: { density: 0.36, acceleration: 1.1 },
  after: { density: 0.05, acceleration: 3 },
};
export type TrafficMode = keyof typeof TRAFFIC;

export interface Vehicle {
  position: number;
  speed: number;
  opacity: number;
  leaving: boolean;
}

export interface Lane {
  length: number;
  vehicles: Vehicle[];
  /** Vehicles still owed to the lane, or by it, as a running fraction. */
  churn: number;
}

export const FREE_SPEED = 6.5;

const COMFORTABLE_BRAKING = 4;
const TIME_HEADWAY = 0.35;
const MIN_GAP = 0.35;
const CHURN_PER_SECOND = 24;
const FADE_PER_SECOND = 3;
const WARM_UP_SECONDS = 40;
const LONGEST_STEP = 1 / 30;

export const modulo = (value: number, length: number) => ((value % length) + length) % length;

function gapAhead({ vehicles, length }: Lane, index: number) {
  const leader = vehicles[(index + 1) % vehicles.length];
  return Math.max(0.05, modulo(leader.position - vehicles[index].position - 1, length));
}

function accelerationOf(lane: Lane, index: number, maximum: number) {
  const { speed } = lane.vehicles[index];
  const leader = lane.vehicles[(index + 1) % lane.vehicles.length];
  const closing =
    (speed * (speed - leader.speed)) / (2 * Math.sqrt(maximum * COMFORTABLE_BRAKING));
  const desiredGap = MIN_GAP + Math.max(0, speed * TIME_HEADWAY + closing);

  return maximum * (1 - (speed / FREE_SPEED) ** 4 - (desiredGap / gapAhead(lane, index)) ** 2);
}

/** Slips a slow vehicle in ahead of a random one that has room for it plus 0.3 on either side. */
function addVehicle(lane: Lane) {
  const start = Math.floor(Math.random() * lane.vehicles.length);

  for (let offset = 0; offset < lane.vehicles.length; offset++) {
    const index = (start + offset) % lane.vehicles.length;
    if (gapAhead(lane, index) < 1.6) continue;

    const { position, speed } = lane.vehicles[index];
    lane.vehicles.splice(index + 1, 0, {
      position: modulo(position + 1.3, lane.length),
      speed: speed * 0.3,
      opacity: 0,
      leaving: false,
    });
    return;
  }
}

function removeVehicle(lane: Lane) {
  const staying = lane.vehicles.filter((vehicle) => !vehicle.leaving);
  staying[Math.floor(Math.random() * staying.length)].leaving = true;
}

const vehiclesAt = (length: number, density: number) =>
  Math.max(2, Math.round(length * density));

/** Moves the lane forward, letting vehicles in or out until it reaches the density of the mode. */
export function step(lane: Lane, mode: TrafficMode, elapsed: number) {
  const { density, acceleration } = TRAFFIC[mode];
  const seconds = Math.min(elapsed, LONGEST_STEP);
  const target = vehiclesAt(lane.length, density);
  const staying = lane.vehicles.filter((vehicle) => !vehicle.leaving).length;

  lane.churn = staying === target ? 0 : lane.churn + CHURN_PER_SECOND * seconds;
  if (lane.churn >= 1) {
    lane.churn -= 1;
    if (staying > target) removeVehicle(lane);
    else addVehicle(lane);
  }

  const accelerations = lane.vehicles.map((_, index) =>
    accelerationOf(lane, index, acceleration),
  );
  lane.vehicles.forEach((vehicle, index) => {
    vehicle.speed = Math.max(0, vehicle.speed + accelerations[index] * seconds);
    vehicle.position = modulo(vehicle.position + vehicle.speed * seconds, lane.length);
    vehicle.opacity = Math.min(
      1,
      vehicle.opacity + (vehicle.leaving ? -FADE_PER_SECOND : FADE_PER_SECOND) * seconds,
    );
  });
  lane.vehicles = lane.vehicles.filter((vehicle) => !vehicle.leaving || vehicle.opacity > 0);
}

/** Builds a lane whose traffic has already settled, waves included. */
export function createLane(length: number, mode: TrafficMode): Lane {
  const count = vehiclesAt(length, TRAFFIC[mode].density);
  const lane: Lane = {
    length,
    churn: 0,
    vehicles: Array.from({ length: count }, (_, index) => ({
      position: ((index + Math.random() * 0.5) * length) / count,
      speed: Math.random() * FREE_SPEED,
      opacity: 1,
      leaving: false,
    })),
  };

  for (let time = 0; time < WARM_UP_SECONDS; time += LONGEST_STEP) {
    step(lane, mode, LONGEST_STEP);
  }
  return lane;
}
