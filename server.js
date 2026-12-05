import express from 'express';



const app = express();
const PORT = 4000;

app.use(express.json());


app.get('/', (req, res) => {
   res.send("Hello from server")
})

app.listen(PORT, ()=> console.log(`server running on port ${PORT}`))
