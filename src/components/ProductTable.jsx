/* eslint-disable no-unused-vars */

import React from "react";

import {
  FaEdit,
  FaTrash,
} from "react-icons/fa";

const ProductTable = ({
  products,
}) => {

  return (
    <div className="overflow-x-auto bg-[#111827] border border-white/10 rounded-3xl">

      <table className="w-full text-white">

        <thead className="border-b border-white/10">

          <tr>

            <th className="p-5 text-left">
              Image
            </th>

            <th className="p-5 text-left">
              Name
            </th>

            <th className="p-5 text-left">
              Price
            </th>

            <th className="p-5 text-left">
              Status
            </th>

            <th className="p-5 text-left">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {products.map((product) => (

            <tr
              key={product._id}
              className="border-b border-white/5"
            >

              <td className="p-5">

                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-16 h-16 rounded-xl object-cover"
                />

              </td>

              <td className="p-5">
                {product.name}
              </td>

              <td className="p-5">
                ₹ {product.price}
              </td>

              <td className="p-5">

                <span className={`px-4 py-2 rounded-full text-sm
                  
                  ${
                    product.available
                      ? "bg-green-500/20 text-green-400"
                      : "bg-red-500/20 text-red-400"
                  }`}
                >

                  {
                    product.available
                      ? "Available"
                      : "Unavailable"
                  }

                </span>

              </td>

              <td className="p-5">

                <div className="flex items-center gap-4">

                  <button className="text-blue-400 text-lg">
                    <FaEdit />
                  </button>

                  <button className="text-red-400 text-lg">
                    <FaTrash />
                  </button>

                </div>

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default ProductTable;