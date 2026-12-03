Introduction

In TypeScript. any unknown and never are three special types. They works differently from normal types. Understanding these we can avoid many errors and that is the thing which make our code more safer. Each type have a different purcharectaristicpose in TypeScript.

Detailed Explanation

 Any Type
it canbe any kind of type and it is the topmost type ,for top type all other type has been created ,we can use top type to another and not another to top type
ex: 
let value: any = "Hello";

core type
core types are string,and number so it is expender from top types
ex: const age:number=22;

unit type
unit type use when there is no return type
ex: const handleerror=()=>void

literal types
literal type use for specific kye
ex:
type user="admin"|"host"

never type
never use for somethis the will not retun never


Conclusion

To conclude. any allows any type without proper checking. unknown accepts any value but requires type checking. never represents something that never happens or returns. Among these three unknown is usually a better choice than any because it makes our code more safe and reliable.