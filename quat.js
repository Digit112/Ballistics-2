class quat {
	static IDENTITY = [1, 0, 0, 0]
	
	constructor(w, x, y, z) {
		this.w = w
		this.x = x
		this.y = y
		this.z = z
	}
	
	static from_axis_angle(axan) {
		let ca2 = Math.cos(axan.mag() / 2)
		let sa2 = Math.sin(axan.mag() / 2)
		axan.normalize()
		
		return new quat(ca2, axan.x*sa2, axan.y*sa2, axan.z*sa2)
	}
	
	new_conjugate() {
		return new quat(this.w, -this.x, -this.y, -this.z)
	}
	
	conjugate() {
		this.x = -this.x
		this.y = -this.y
		this.z = -this.z
		return this
	}
	
	static new_quat_mul(a, b) {
		return new quat(
			a.w*b.w - a.x*b.x - a.y*b.y - a.z*b.z,
			a.w*b.x + a.x*b.w + a.y*b.z - a.z*b.y,
			a.w*b.y - a.x*b.z + a.y*b.w + a.z*b.x,
			a.w*b.z + a.x*b.y - a.y*b.x + a.z*b.w
		)
	}
	
	static new_quat_mul_by_vec3(a, b) {
		return new quat(
			0       - a.x*b.x - a.y*b.y - a.z*b.z,
			a.w*b.x + 0       + a.y*b.z - a.z*b.y,
			a.w*b.y - a.x*b.z + 0       + a.z*b.x,
			a.w*b.z + a.x*b.y - a.y*b.x + 0
		)
	}
	
	static new_vec3_mul(a, b) {
		return new vec3(
			a.w*b.x + a.x*b.w + a.y*b.z - a.z*b.y,
			a.w*b.y - a.x*b.z + a.y*b.w + a.z*b.x,
			a.w*b.z + a.x*b.y - a.y*b.x + a.z*b.w
		)
	}
	
	rotate(point) {
		return quat.new_vec3_mul(quat.new_quat_mul_by_vec3(this, point), this.new_conjugate())
	}
}