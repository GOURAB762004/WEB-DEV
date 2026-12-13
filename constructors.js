
/*  CONSTRUCTOR=  SPECIAL METHOD FOR DEFINING THE PROPERTIES AND
                  METHODS OF OBJECT

*/

function Car(make,model,year,color){
    this.make=make,
    this.model=model,
    this.year=year,
    this.color=color
    this.drive=function(){console.log(`You Drive The ${this.model}`)}
}

const car1=new Car("Ford","Mustang","2024","Red");
/*
for (const key in car1) {
   console.log(`${car1[key]}`)

}
   */
  car1.drive();