// Abstraction
class ATM{
    withdraw(){
        this.#ValidatePin();
        console.log("Money is withdraw")
    }
    #ValidatePin(){
        console.log("Pin is valid")
    }
}
const atm = new ATM()
atm.withdraw()