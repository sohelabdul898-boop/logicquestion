// practice of inheritance 
class Vehical{
    start(){
console.log("vehical was start")
    }
}
class Bike extends Vehical{
    Ride(){
        console.log("bike was ride")
    }
}
const bike = new Bike()
bike.Ride()
bike.start()