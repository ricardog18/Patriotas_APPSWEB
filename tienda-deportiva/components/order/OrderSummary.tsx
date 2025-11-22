"use client"
import {useStore} from "@/src/store";
import ProductDetails from "./ProductDetails";

export default function OrderSummary() {
  const order = useStore((state) => state.order);

  return (
    <aside className="lg:h-screen lg:overflow-y-scroll md:w-64 lg:w-96 p5">
        <h1 className=" text-4xl text-center font-black">Mi Pedido</h1>

        {order.length === 0 ? <p className="text-center my-10">El carrito está vacío</p> : (
          <div className=" mt-5">
            {order.map(item => (
              <ProductDetails 
                key={item.id} 
                item={item} 
              />
            ))}
          </div>
        )}
    </aside>
  )
}

/*const OrderSummary = () => {
  return (
    <aside className="lg:h-screen lg:overflow-y-scroll 
    md:w-64 lg:w-96 p5">
        <h1 className=" font-black">Mi Pedido</h1>
    </aside>
  )
}

export default OrderSummary
*/