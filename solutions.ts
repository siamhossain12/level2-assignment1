const multiplyValue=(value:number,multiplier?:number)=>{
      if(multiplier){
        return value*multiplier;
      }else if(multiplier!==0){
        return value*2;
      }
      return value*0;

}





const processInput=(value:string | number | boolean):string | number=>{
 if(typeof value==="string"){
    return value.trim().toLowerCase();
 }
 else if(typeof value==="number"){
    return value*10;
 }
 else{
       if(value === true){
        return "Active";
       }
       return "Inactive"
 }
}






const formatCoordinate=(values: readonly [number,number,string]
    
)=>{
    return `Location: ${values[2]} (${values[0]}, ${values[1]})`
}
console.log(formatCoordinate([22.35, 91.78, "Chittagong"]))





const  concatenateArrays=<T>(...value:T[][]):T[]=>{
    
    return value.flat();
}

const stringArr = concatenateArrays([1, 2], [3, 4], [5]);






interface Course{
    title :string;
    students: number;
    isPublished: boolean;
}
const getPopularCourses=(courses:Course[],minStudents:number):Course[]=>{
  
 return courses.filter((course)=>course.students>=minStudents && course.isPublished===true )
}
const courses = [
  { title: "TypeScript Mastery", students: 120, isPublished: true },
  { title: "Draft Course", students: 200, isPublished: false },
  { title: "Basic HTML", students: 45, isPublished: true },
  { title: "Next.js Pro", students: 85, isPublished: true }
];

const objArr = getPopularCourses(courses, 80);







const pluckValues=<T ,K extends keyof T>(users:T[],kye:K):T[K][]=>{
    return  users.map((user)=>user[kye]);
}
const users = [
  { id: 1, name: "Rakib", role: "Admin" },
  { id: 2, name: "Sadia", role: "Editor" },
  { id: 3, name: "Tariq", role: "Subscriber" }
];

console.log(pluckValues(users, "name"));
console.log(pluckValues(users, "id"));





class Employee{
   
    constructor( protected name:string,
    private   baseSalary:number){

    }
    getDetails(){
        return console.log(`Employee: ${this.name}, Base Salary: ${this.baseSalary}`)
    }

}


class Manager extends Employee{
    constructor(
        name:string,
         baseSalary:number,
        private department:string
    ){
      super(name,baseSalary);
    }
    getRoleInfo(){
        return  console.log(`Manager of ${this.department}: ${this.name}`)
    }
}

const manager = new Manager("Alice", 50000, "Engineering");
manager.getDetails();
manager.getRoleInfo();










const validateAgeAsync = async(age: number): Promise<string> => {
  return new Promise(() => {
    if (age < 18) 
        {
      throw new Error("Access Denied: Must be 18 or older");
    } 
    else 
        {
      setTimeout(() => {console.log("Access Granted"); }, 1000);
    }
  });
};

const result =await validateAgeAsync(10);








