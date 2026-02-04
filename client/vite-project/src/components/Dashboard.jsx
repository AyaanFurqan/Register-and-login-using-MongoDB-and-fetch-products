import React, { useEffect, useState } from 'react'
import 'dotenv/config'

const Dashboard = () => {
    const [userdata, setuserdata] = useState([])

    async function fetchallproduts() {
        try {
            
            const response = await fetch(`http://localhost:3000/api/getallproducts`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include'
            })
            const data = await response.json()

            setuserdata(data)
            console.log(data)
        } catch (error) {
            console.error("Fetch error:", error)
        }
    }

    useEffect(() => {
        fetchallproduts()
    }, [])

    return (
       
    <div>
        <h1>All Products</h1>
        <div className="product-container">
            {userdata.products?.map((item,index) => (
                <div key={item._id || index} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
                    <img style={{height: '90px', alignItems:'centre'}} src={item.productimg} alt="" />
                    <h3>Product Name: {item.productname}</h3>
                    <p>Price: Rs.{item.price}</p>
                    <p>Description: {item.description}</p>
                </div>
            ))}

            {userdata.products?.length == 0 && <p>No products found.</p>}
        </div>h =
    </div>
);
    
}

export default Dashboard
