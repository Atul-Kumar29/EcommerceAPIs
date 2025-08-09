const express = require('express');
const app = express();
app.use(express.json())

const items = [
    { id: 1, name: "Iphone 16 pro", price: 100 },
    { id: 2, name: "samsung s24 ultra", price: 200 },
    { id: 3, name: "Asus Tuf15", price: 300 }
];

const categories = [
    { id: 1, name: "Electronics" },
    { id: 2, name: "Clothing" },
    { id: 3, name: "Books" }
];

const discounts = [
    { id: 1, discount: 200 },
    { id: 2, discount: 20 },
    { id: 3, discount: 300 }
];

const adress = {};

// GET all items
app.get('/items', (request, response) => {
    response.json({
        status: 200,
        message: "Items fetched successfully",
        data: items
    });
});

// GET item details
app.get('/item/details', (request, response) => {
    const itemID = request.query.itemID;
    const filteredItems = items.filter((item) => item.id == itemID);

    if (filteredItems.length > 0) {
        response.json({
            status: 200,
            message: "Item details fetched successfully",
            data: filteredItems
        });
    } else {
        response.json({
            status: 404,
            message: "Item not found"
        });
    }
});

// GET discounts
app.get('/discounts', (request, response) => {
    response.json({
        status: 200,
        message: "Discounts fetched successfully",
        data: discounts
    });
});

// GET categories
app.get('/categories', (request, response) => {
    response.json({
        status: 200,
        message: "Categories fetched successfully",
        data: categories
    });
});

//Address
app.post('/address',(request,response)=>{
    const name = request.body.name;
    const addr = request.body.addr;
    const pincode = request.body.pincode;
    const city = request.body.city; 
    const state = request.body.state;
    const country = request.body.country;

    address = {
        name: name,
        addr: addr,
        pincode: pincode,
        city: city,
        state: state,
        country: country
    }
    
    response.send('Updated address successfully')
})

app.delete('/address',(request,response)=>{
    address = {}
    response.send('Deleted successfully')
})

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
