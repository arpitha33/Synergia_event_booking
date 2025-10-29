const express=require('express')
const app=express()
app.use(express.json());
app.get('/resume',(request,response)=>{
    const resume={
        'name':'Arpitha',
        }
    response.json(resume)
})
//route parameter
app.get('/users/:userid',(request,response)=>{
    const userId=request.params.userid
    console.log(userId)
    response.status(200)
})
//query parameter
app.post('/login',(request,reponse)=>{
    const email=request.body.emailId;
    const password=request.body.password;
    console.log(email)
    console.log(password)
    response.send(200)
})
app.get('/movie',(request,response)=>{
    const mname=request.query.moviename;
    const director=request.query.director;
    const actor=request.query.actor;
    const actress=request.query.actress;
    console.log(mname)
    console.log(director)
    console.log(actor)
    console.log(actress)
    response.send(200)

})
app.listen(3000,()=>{ 
    console.log('I hav started')
})
app.get('/users/userid')
app.get('/login')
app.get('/movie')
