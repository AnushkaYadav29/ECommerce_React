import React, { useEffect, useState } from 'react'
import Card from './Card'

const ProductList = ({ searchTerm, category }) => {

    const [products, setProducts] = useState([])
    const [filteredProducts, setFilteredProducts] = useState([])

    async function fetchData() {

        try {

            const res = await fetch(
                'https://674e84f1635bad45618eebc1.mockapi.io/api/v1/zeptoproducts'
            )

            const data = await res.json()

            setProducts(data)
            setFilteredProducts(data)

        } catch (error) {

            console.log(error)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    // Search + Filter Logic
    useEffect(() => {

        let updatedProducts = [...products]

        // Search
        if (searchTerm) {

            updatedProducts = updatedProducts.filter((product) =>
                product.name.toLowerCase().includes(
                    searchTerm.toLowerCase()
                )
            )
        }

        // Category
        if (category !== "all") {

            updatedProducts = updatedProducts.filter(
                (product) =>
                    product.category.toLowerCase() ===
                    category.toLowerCase()
            )
        }

        setFilteredProducts(updatedProducts)

    }, [searchTerm, category, products])

    return (

        <div className="container-fluid">

            <div className="row">

                {
                    filteredProducts.map((prod, i) => (

                        <div className='col-md-3 mb-3' key={i}>

                            <Card product={prod} />

                        </div>
                    ))
                }

            </div>

        </div>
    )
}

export default ProductList