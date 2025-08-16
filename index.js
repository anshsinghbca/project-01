const express=require('express');
const users=require('./MOCK_DATA.json');

const app=express();

const PORT=5000;

app.get('/users',(req,res)=>{
    const html=`<ul>
    ${users.map(user=>`<li>${user.first_name}</li>`).join("")}
    </ul>`;
    res.send(html);
    
    
})

app.get('/api/users',(req,res)=>{
    return res.json(users);
});

app.get('/api/users/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    const user = users.find(ansh => ansh.id === id); 
    return res.json(user);
});



app.listen(PORT,()=>console.log(`ansh singh chutiya",${PORT}`));
