# Projectile

## Coordinate systems

"Forward", "Right", and "Up" correspond to the x, y, and z axes respectively.
All coordinate systems are left-handed and orthogonal. "Right" is always equal to Up x Forward.
All coordinate systems are identically scaled with the base axes being one foot each.

The following coordinate systems are defined:

### Global

- The global space is equal to Earth-space at time 0.

### Earth

- The same as the ECEF coordinate system used by GPS except left-handed (with the positive Y axis passing through longitude 90W instead of 90E)
- Origin is the Earth's center of mass.
- Up points from there towards the geographic north pole.
- Forward points towards the intersection of the prime meridian and equator.

### Barrel

- Origin is at the tip of the barrel.
- Forward is the direction the barrel is pointing.
- Right is the normalized cross product of the local gravity vector (colloquially "Up") and the Forward vector.
- In the absence of wind and the Coriolis effect, the bullet will never move "left" or "right" in this space (or in Shooter-space for that matter).

### Shooter

- Origin is equal to the origin of Barrel-space
- Up is the local gravity vector, the normal vector of a "level" plane, colloquially "Up".
- Forward is defined such that the xz planes of Shooter-space and Barrel-space are equal.

### Sight

- Origin is at the intersection of the xz plane of Barrel-space and the axis that the sight can be rotated around. (So on a pistol with an adjustable near sight, this would be the far sight).
- Right is the cross product of the local gravity vector (colloquially "Up") and the Forward vector.
- Forward is the direction pointed in by the sight.

## Construction of the Coordinate Systems

Earth space is constaant at t=0 and slowly rotating throughout the calculations.
The latitude, longitude, and altitude are used to obtain a local gravity vector. A compass heading and pitch give the direction of the barrel, and these are used to construct Shooter-space and Barrel-space.
An offset, specified in Barrel-space, gives the origin of Sight-space. In addition, the angle between the forward vector of Sight-space and Barrel-space must be provided as both a pitch and yaw.
The definition of Sight-space, in addition to the sight ordinate (the gap between the origin of Sight-space and the sightline aka sight centerline) allows the calculation of the sightline.

These systems form a hierarchy like so:
  Global
    Earth
	  Shooter
	    Sight
	    Barrel

Shooter-space is (of course) the most intuitive frame to perform analysis, since it is the only one where gravity is guaranteed to pull things straight down...
All of these systems are constant with respect to the slowly-rotating Earth-space.
The Sight and Barrel spaces are also considered constant in Shooter space.

## Firing

The bullet's position and velocity are initialized in Shooter-space and converted to global space prior to physics calculations.
This adds about 1500fps to the bullet's motion at the equator, which is comparable to the muzzle velocity of most guns, so thankfully doesn't do much to impede the accuracy of floating-point calculations.

## Wind

The wind is specified with a compass heading, pitch, and speed. This is converted to a vector in Earth-space.
For all points along the bullet's trajectory, this vector is projected onto the local gravitationally level plane, then pitched up the specified amount and normalized to the specified speed.
This procedure ensures that the specified wind pitch is accurate along the bullet's trajectory as the local gravitational field shifts.
Using a simple global vector instead would cause tailwinds to turn into updrafts and headwinds into downdrafts as the bullet travels along the curvature of the Earth's surface.

The difference between this wind vector and the bullet's velocity is the only non-constant value required to perform the aerodynamic drag calculations which dominate the bullet's trajectory.
Although, this is only true as long as temperature, humidity, and pressure are taken to be constant.