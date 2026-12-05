import express from 'express';



const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());


app.get('/', (req, res) => {
   res.send("Hello from server")
})

app.listen(PORT, '0.0.0.0', ()=> console.log(`Server running on port ${PORT}`))
