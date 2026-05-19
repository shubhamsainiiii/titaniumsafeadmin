/* eslint-disable no-unused-vars */

import React from "react";

import ProductTable from "../components/ProductTable";

const Products = () => {

    const products = [
        {
            _id: 1,

            name: "Titanium Safe X1",

            price: 45000,

            available: true,

            images: [
                "https://images.unsplash.com/photo-1580910051074-3eb694886505?q=80&w=1200&auto=format&fit=crop",
            ],
        },
    ];

    return (
        <div>

            <div className="flex items-center justify-between mb-10">

                <h2 className="text-4xl font-bold text-white">

                    Products

                </h2>

            </div>

            <ProductTable
                products={products}
            />

        </div>
    );
};

export default Products;