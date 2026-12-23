import 'dotenv/config'
import express from 'express'
import productsRouter from './routes/products.js'

const app = express()
const PORT = process.env.PORT || 3000

app.set('view engine', 'ejs');
app.use(express.urlencoded({extended: true}));

app.use('/produits', productsRouter);
app.get('/', (req,res)=> res.redirect('/produits'));

app.listen(PORT, ()=> console.log(`http://localhost:${PORT}`));
