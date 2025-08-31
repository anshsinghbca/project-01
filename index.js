const express=require('express');

const users=require('./MOCK_DATA.json');

const app=express();

const PORT=8000;




app.get('/users', (req, res) => {
  const html = `<ul>
    ${users.map(u => `
      <li>
      <p>${u.id}</p>
        <p>${u.first_name}</p>
        <p>${u.last_name}</p>
        <p>${u.email}</p>
        <p>${u.gender}</p>
        <p>${u.job_title}</p>
        <img src="${u.avatar}" width="100"/>
      </li>
    `).join("")}
  </ul>`;
  res.send(html);
});



app.get('/api/users',(req,res)=>{
   return res.json(users);
});




app.listen(PORT,()=>console.log(`ansh singh chutiya",${PORT}`));
