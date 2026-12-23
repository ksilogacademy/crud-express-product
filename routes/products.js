
import { Router } from "express";
import db from "../config/db.js";


const router = Router();

router.get('/', async (req, res)=> {
    const [products] = await db.query('SELECT * FROM crud_produits.produits');
    res.render('products/index', {titre : 'Produits', products});
});

export default router