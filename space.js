// Simplistic representation of a space as a rotation followed by an orbit.
// A space is inertial and can have both linear and angular velocity.
// The angular velocity is stored as an axis-angle vector, whose direction specifies the axis of rotation and magnitude specifies the angle of rotation in radians.
// velocities are in feet per second and radians per second.
class space {
	constructor(offset = new vec3(...vec3.ZERO), rotation = new vec3(...vec3.ZERO), linear_vel = new vec3(...vec3.ZERO), angular_vel = new vec3(...vec3.ZERO)) {
		this.offset = offset
		this.rotation = rotation
		this.linear_vel = linear_vel
		this.angular_vel = angular_vel
	}
	
	// Converts a vector from this space into its parent's space (by applying the transformation).
	// Takes in a time parameter in seconds to account for the inertial motion of this space, if any.
	to_parent_space(point, time=0) {
		let sum_rotation = quat.new_quat_mul(
			quat.new_from_axis_angle(this.angular_vel.new_scaled(time)),
			quat.new_from_axis_angle(this.rotation)
		)
		
		let sum_translation = vec3.new_add(
			this.offset,
			this.linear_vel.new_scaled(time)
		)
		
		return sum_rotation.rotate(point).add(sum_translation)
	}
	
	// Converts a vector from parent space into this space by inverting the transformations.
	// Takes a time parameter in seconds to account for the inertial motion of this space.
	to_local_space(point, time=0) {
		let sum_rotation = quat.new_quat_mul(
			quat.new_from_axis_angle(this.angular_vel.new_scaled(time)),
			quat.new_from_axis_angle(this.rotation)
		)
		
		let sum_translation = vec3.new_add(
			this.offset,
			this.linear_vel.new_scaled(time)
		)
		
		return sum_rotation.conjugate().rotate(point.new_sub(sum_translation))
	}
}