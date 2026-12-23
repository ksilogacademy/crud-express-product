
import { Router } from "express";
import db from "../config/db.js";


const router = Router();

router.get('/', async (req, res)=> {
    const [products] = await db.query('SELECT * FROM crud_produits.produits');
    res.render('products/index', {titre : 'Produits', products});
});

router.get('/ajouter', (req, res)=> {
    res.render('products/form', 
        {
            titre : "Ajout d'un produit", 
            action: '/produits/ajouter',
            product: {}
        }
    )    
});

router.post('/ajouter', async (req, res)=> {
    const {name, price, quantity} = req.body;
    console.log(req.body);
    
    await db.query(
        'INSERT INTO crud_produits.produits(nom, prix, quantite) VALUES (?,?,?)',
        [name, price, quantity]
    );
    res.redirect('/produits');
});

export default router;