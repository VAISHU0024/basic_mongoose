//mongoose load from library
const mongoose=require('mongoose');

//Lets connect the mongoDB
mongoose.connect("mongodb://localhost:27017/testdb")

.then(async() => {
    const Person=mongoose.model("Person", {name:String,age:Number}, "Person");
    //Insert
        await Person.create({name:"Vaishu",age:19});
        await Person.create({name:"Dinesh",age:20});
        await Person.create({name:"Kavya",age:20});
        await Person.create({name:"Nivithra",age:21});
        
        console.log("Two Persons inserted");
    //Read
        const allpeople=await Person.find();
        console.log("All People:", allpeople);
    
    //Update
        await Person.updateOne({name:"Vaishu"},{age:25});
        console.log("Vaishu age updated to 30.");

    //Delete
        await Person.deleteOne({name:"Dinesh"});
        console.log("Dinesh Deleted");

    //Youngest One cons
        const youngest = await Person.find().sort({ age: 1 }).limit(1);
        console.log("Youngest Person:", youngest);




    await mongoose.disconnect();
})
.catch(err => console.error(err));

