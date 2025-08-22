console.log("Hello projectiles!")

// Left-handed

// Static arithmetic operators (with prefix "new_") leave their operands unchanged and return a new result.
// Their non-static counterparts store the result on the calling vector and always return "this", avoiding the overhead of unnecessary allocations.
// The non-static sub and div functions have two counterparts each since the operations are not commutative.

class vec3 {
	static ZERO = [0, 0, 0]
	static UP = [0, 0, 1]
	static RIGHT = [0, 1, 0]
	static FORWARD = [1, 0, 0]
	
	constructor(x, y, z) {
		this.x = x
		this.y = y
		this.z = z
	}
	
	copy() {
		return new vec3(this.x, this.y, this.z);
	}
	
	static new_neg() {
		return new vec3(-this.x, -this.y, -this.z)
	}
	
	static new_add(a, b) {
		return new vec3(a.x + b.x, a.y + b.y, a.z + b.z)
	}
	
	static new_sub(a, b) {
		return new vec3(a.x - b.x, a.y - b.y, a.z - b.z)
	}
	
	static new_mul(a, b) {
		return new vec3(a.x * b.x, a.y * b.y, a.z * b.z)
	}
	
	static new_div(a, b) {
		return new vec3(a.x / b.x, a.y / b.y, a.z / b.z)
	}
	
	static new_mod(a, b) {
		return new vec3(a.x % b.x, a.y % b.y, a.z % b.z)
	}
	
	// Non-static, in-place calculations //
	
	neg() {
		this.x = -this.x
		this.y = -this.y
		this.z = -this.z
		return this
	}
	
	add(that) {
		this.x += that.x
		this.y += that.y
		this.z += that.z
		return this
	}
	
	sub_from_this(that) {
		this.x -= that.x
		this.y -= that.y
		this.z -= that.z
		return this
	}
	
	sub_this_from(that) {
		this.x = that.x - this.x
		this.y = that.y - this.y
		this.z = that.z - this.z
		return this
	}
	
	mul(that) {
		this.x *= that.x
		this.y *= that.y
		this.z *= that.z
		return this
	}
	
	div_this_over(that) {
		this.x /= that.x
		this.y /= that.y
		this.z /= that.z
		return this
	}
	
	div_over_this(that) {
		this.x = that.x / this.x
		this.y = that.y / this.y
		this.z = that.z / this.z
		return this
	}
	
	// Other operations //
	
	new_scaled(scalar) {
		return new vec3(this.x*scalar, this.y*scalar, this.z*scalar)
	}
	
	scaled(scalar) {
		this.x *= scalar
		this.y *= scalar
		this.z *= scalar
	}
	
	static dot(a, b) {
		return a.x*b.x + a.y*b.y + a.z*b.z
	}
	
	static cross(a, b) {
		return new vec3(
			a.y*b.z - a.z*b.y,
			a.z*b.x - a.x*b.z,
			a.x*b.y - a.y*b.x
		)
	}
	
	sqr_mag() {
		return this.x*this.x + this.y*this.y + this.z*this.z
	}
	
	mag() {
		return Math.sqrt(this.sqr_mag())
	}
	
	new_normalize(new_mag=1) {
		let mag_mul = this.mag() / new_mag
		if (mag_mul == 0) return new vec3(...vec3.ZERO)
		
		return new vec3(
			this.x / mag_mul,
			this.y / mag_mul,
			this.z / mag_mul
		)
	}
	
	normalize(new_mag=1) {
		let mag_mul = this.mag() / new_mag
		if (mag_mul == 0) return this
		
		this.x /= mag_mul
		this.y /= mag_mul
		this.z /= mag_mul
		return this
	}
	
	toString() {
		return `(${this.x}, ${this.y}, ${this.z})`
	}
}