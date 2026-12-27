import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { tokenContext } from "../../context/AuthContext";

export default function UserOrder() {
  const { userData } = useContext(tokenContext);
  const [orders, setOrders] = useState(null);

  async function getMyOrder() {
    await axios
      .get(`https://ecommerce.routemisr.com/api/v1/orders/user/${userData.id}`)
      .then(function (res) {
        console.log(res.data);
        setOrders(res.data);
      })
      .catch(function (err) {
        console.log(err);
      });
  }

  useEffect(() => {
    if (userData?.id) {
      getMyOrder();
    }
  }, [userData]);

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">
        <p className="text-gray-500 font-medium">Total Orders</p>
        <h2 className="text-3xl font-bold text-purple-600 mt-2">
          {orders?.length}
        </h2>
      </div>

      {orders?.map((ele) => (
        <div
          key={ele.id}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6"
        >
          <h3 className="font-bold text-gray-800 mb-5">Order #{ele.id}</h3>

          {ele.cartItems.map((product) => (
            <div
              key={product.id}
              className="flex flex-col sm:flex-row gap-5 items-center py-5 border-b border-gray-200 last:border-b-0"
            >
              <img
                src={product.product.imageCover}
                alt={product.product.title}
                className="w-28 h-28 object-cover rounded-xl"
              />

              <div className="flex-1 w-full">
                <h4 className="font-bold text-gray-800 text-lg">
                  {product.product.title}
                </h4>

                <p className="text-sm text-gray-500 mt-2">
                  Brand: {product.product.brand.name}
                </p>

                <p className="text-sm text-gray-500">
                  Category: {product.product.category.name}
                </p>

                <p className="text-sm text-gray-500 mt-2">
                  Quantity: {product.count} pieces
                </p>

                <p className="text-sm text-yellow-500 mt-2">
                  ★ {product.product.ratingsAverage} (
                  {product.product.ratingsQuantity} reviews)
                </p>

                <p className="font-bold text-purple-600 mt-2">
                  Unit Price: {product.price} EGP
                </p>
              </div>
            </div>
          ))}

          <div className="border-t-2 border-gray-200 mt-4 pt-5 flex justify-between items-center">
            <span className="font-semibold text-gray-600">Order Total</span>

            <span className="font-bold text-xl text-purple-600">
              {ele.totalOrderPrice} EGP
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
