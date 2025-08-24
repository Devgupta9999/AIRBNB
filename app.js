const express = require('express');
const app  = express();
const mongoose = require('mongoose');
const listing = require('./Models/listing.js');
const path = require('path');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');



const MONGO_URL='mongodb://127.0.0.1:27017/wanderlust';
async function main(){
    await mongoose.connect(MONGO_URL);
}

main()
.then(()=>{
    console.log('connected to db');
})
.catch((err)=>{
    console.log(err);  
})

app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));
app.use(express.urlencoded({extended : true}));
app.use(methodOverride('_method'));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname,'public')));

app.get('/',(req,res)=>{
    res.send('hii! i am root');
});
//INDEX ROUTE
app.get('/listings',async(req,res)=>{
   const allListings = await listing.find({})
   res.render('listings/index.ejs',{allListings});
});

//NEW ROUTE
app.get('/listing/new',(req,res)=>{
    res.render('listings/new.ejs');
})

//SHOW ROUTE
app.get('/listings/:id',async(req,res)=>{
    let {id} = req.params;
   const listings = await listing.findById(id);
   res.render('listings/show.ejs',{listing: listings});
})
//CREATE ROUTE
app.post('/listings',async(req,res)=>{
    const newListing = new listing(req.body.listing);
   await newListing.save();
   res.redirect("/listings");
})

//EDIT ROUTE
app.get('/listings/:id/edit', async (req, res) => {
    let { id } = req.params;
    const foundListing = await listing.findById(id);
    res.render('listings/edit.ejs', { listing: foundListing });
});
//UPDATE ROUTE
app.put('/listings/:id', async (req, res) => {
    let { id } = req.params;
    await listing.findByIdAndUpdate(id, { ...req.body.listing });
    res.redirect(`/listings/${id}`);
});
//DELETE ROUTE
app.delete('/listings/:id', async (req, res) => {
    let { id } = req.params;
    await listing.findByIdAndDelete(id);
    res.redirect('/listings');   // after delete, go back to index
});



// app.get('/textListing' ,async (req , res)=>{
//     let sampleListing = new listing({
//     title : 'home',
//     description : 'hey hello',
//     price : 1500,
//     location : "delhi",
//     country :"india" ,

// });

// await sampleListing.save();
// console.log('sample is saved');
// res.send('successfully saved listing');
// });


app.listen(8080 , (req , res)=>{
    console.log('server is started'); 
});

