const express= require("express");
const fs= require("fs")
const app= express();
function ReadData()
{
     users = fs.readFileSync("./data.json","utf-8");
     return JSON.parse(users);
}
 function WriteData(users)
 {
    fs.writeFileSync("./data.json", JSON.stringify(users, null , 2), "utf-8")

 }
app.use(express.json());

app.post("/add",(req, res, next)=>
{
    const users = ReadData();
    const newUser= req.body
    console.log(typeof users ,users);
    const isEmailExe= users.find((data)=>data.email==newUser.email)
    console.log(typeof isEmailExe ,{object:isEmailExe})
    if(isEmailExe)
    { 
        res.status(401).json(users)
        return;

    }
    else
    {

        users.push(newUser);
        WriteData(users);
        res.status(200).json("user added ");
        return ;
    }


})

app.patch("/update{/:id}",(req,res,next)=>
{
  const users= ReadData();
  const newData= req.body;
  const {id}= req.params;
 const dataToUpdate=["name", "age","email", "password"];
 const dataUpdated=[];
 const user = users.find(u => u.id == id);
  if(user){
 for(let field of dataToUpdate)
 {
    if(newData!==undefined && user[field] !== newData[field])
    {
        user[field] = newData[field];
        dataUpdated.push(field);
    }
    
 }
 if (dataUpdated.length === 0) {
    return res.status(200).json({
      message: "No changes detected."
    });
  }

  WriteData(users);

  res.status(200).json({message: `User ${dataUpdated.join(" and ")} updated successfully.`});
}
else
{
    res.status(400).json({message:"User ID not found"});

}
})
app.delete("/user{/:id}",(req, res, next)=>
{

    const users= ReadData();
    const id = req.params.id || req.body?.id;
     if(!id)
     {
        res.status(400).json(" ID not found")

     }
  else
     {
    const userindex =users.findIndex((data)=>data.id==id) 
    if(userindex === -1)
    {
         res.status(400).json("user ID not found")

    }
    
  
  else
  {
    users.splice(userindex,1)
    WriteData(users);
    res.status(201).json("user deleted successfully")

  }}
})
 app.get("/user/getbyname{/:query}",(req, res, next)=>{
    const {name}= req.query
    if(name)
    {

    
    const users= ReadData();
    const user= users.find((data)=>data.name==name)
    if(user)
    {
        res.status(200).json(user)
    }
    else
    {
        res.status(400).json("usere name not found")
    }
} 
else
{
    res.status(400).json("no query found")

}

  
 })
app.get("/user",(req, res, next)=>{
  const users= ReadData()
  res.status(200).json(users);
 
 })
 app.get("/user/filter",(req, res, next)=>{
    const users= ReadData();
    console.log(req.query)
    const age= req.query.minage;
    const usersWithRightAge=users.filter((data)=>data.age==age)
    console.log(usersWithRightAge)
    if(usersWithRightAge)
    {
        res.status(200).json(usersWithRightAge);
    }
    else
    {
        res.status(400).json("no user found");

    }
 })
 app.get("/user{/:id}",(req,res,next)=>{
    const id= req.params.id;
    console.log(req.params)
    const users= ReadData();
    if(id)
    {
        const user= users.find((data)=>data.id==id);
        if(user){
           res.status(200).json(user);
        }
        else
          res.status(400).json("no user found")

    }
    else
    {
        res.status(400).json("there is no ID found")

    }

 })
app.all("{/*dummy}",(req, res , next )=>
{
    res.status(400).json("there is no url found right")
    return ;

})
 const port =3000;
app.listen(port, ()=>{console.log("server is running")})