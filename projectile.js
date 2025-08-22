let shooter_lat = 45 * Math.PI / 180
let shooter_lon = -75 * Math.PI / 180
let shooter_alt = 20 // Feet above sea level.
let shooter_heading = 180 * Math.PI / 180 // Compass heading, 0 is North, 90 is East.

let barrel_pitch = 0 // Pitch in degrees over the local gravitationally level plane.
let sight_elavation = 0 // In arcseconds.
let sight_windage = 0 // In arcseconds.
let sight_axis_ordinate = 1 // Orthogonal distance from the barrel centerline to the sight's axis of rotation, in inches.
let sight_centerline_offset = 1 // Orthogonal distance from the sight's axis of rotation to the sight's centerline, in inches.

let wind_speed = 5 // In mph
let wind_heading = 45 * Math.PI / 180 // Compass heading from the shooter's position.
let wind_pitch = 0 // In degrees over the local gravitationally level plane.

function geodetic_to_cartesian(a, b, lat, lon, alt) {
	// Radius of curvature at our latitude:
	let N = a*a / Math.sqrt(Math.pow(a*Math.cos(lat), 2) + Math.pow(b*Math.sin(lat), 2))
	console.log((b*b / (a*a) * N + alt) * Math.sin(lat) / 4000 / 5280)
	return new vec3(
		(N + alt) * Math.cos(lat) * Math.cos(lon),
		(N + alt) * Math.cos(lat) * Math.sin(lon),
		((b/a) * (b/a) * N + alt) * Math.sin(lat)
	)
}

// Returns a normalized vector pointing east, given a point in geocentric Cartesian space.
// Undefined where x = y = 0.
function east_at(point) {
	return vec3.cross(point, new vec3(...vec3.UP)).normalize()
}

// Returns the normal vector to the effectively level plane at these coordinates in geocentric Cartesian space,
// which rely on the passed semi-major (equatorial) & semi-minor (polar) axes (the datum)
function up_at(a, b, point) {
	let axial_dist = 
}

const EARTH_EQUAT_RADIUS = 3963.191*5280
const EARTH_POLAR_RADIUS = 3949.903*5280

let earth = new space(
	new vec3(...vec3.ZERO),
	new vec3(...vec3.ZERO),
	new vec3(...vec3.ZERO),
	new vec3(0, 0, 1).normalize(2*Math.PI/86400) // Spinning!
)

let shooter_position = geodetic_to_cartesian(EARTH_EQUAT_RADIUS, EARTH_POLAR_RADIUS, shooter_lat, shooter_lon, shooter_alt)
console.log(shooter_position.new_scaled(1/EARTH_EQUAT_RADIUS))

console.log(east_at(new vec3(1, 1, 2)))