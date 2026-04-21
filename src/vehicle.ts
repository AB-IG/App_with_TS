// Define the Vehicle interface with required properties and a start() method.
interface Vehicle {
  make: string
  model: string
  year: number
  start(): void
}

// Car implements the Vehicle interface and provides a concrete start() behavior.
class Car implements Vehicle {
  constructor(
    public make: string,
    public model: string,
    public year: number,
  ) {}

  start(): void {
    console.log('Car engine started')
  }
}

// Create a new Car instance and verify that the start() method works.
const myCar = new Car('Toyota', 'Corolla', 2025)
myCar.start()
