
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

    await db.query(
        'INSERT INTO crud_produits.produits(nom, prix, quantite) VALUES (?,?,?)',
        [name, price, quantity]
    );
    res.redirect('/produits');
});

router.get('/modifier/:id', async (req, res)=> {
    const [row] = await db.query(
        'SELECT * FROM crud_produits.produits WHERE id = ?',
        req.params.id 
    );

    if(row.length === 0) return res.status(404).send('produit introuvable');

    res.render('products/form',
        {
            titre : "Modification d'un produit", 
            action: `/produits/modifier/${row[0].id} `,
            product: row[0]
        }
    );
});

router.post('/modifier/:id', async (req, res)=> {
    const {name, price, quantity} = req.body;
    
    await db.query(
        'UPDATE crud_produits.produits SET nom = ?, prix = ?, quantite = ? WHERE id = ?',
        [name, price, quantity, req.params.id]
    );
    res.redirect('/produits');
});

router.post('/supprimer/:id', async (req, res) => {
  await db.query('DELETE FROM crud_produits.produits WHERE id = ?', [req.params.id]);
  res.redirect('/produits');
});

export default router;