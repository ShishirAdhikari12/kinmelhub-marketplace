import { Link, usePage } from "@inertiajs/react";
import CurrencyFormatter from "../Core/CurrencyFormatter";
import { productRoute } from "@/helpers";

const MiniCartDropdown = () => {
  const { totalPrice, totalQuantity, miniCartItems } = usePage().props;
  return (
    <div className="dropdown dropdown-end mr-2">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
        <div className="indicator">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /> </svg>
          <span className="badge badge-sm indicator-item">{totalQuantity}</span>
        </div>
      </div>
      <div
        tabIndex={0}
        className="card card-sm dropdown-content bg-base-100 z-1 mt-3 w-sm shadow">
        <div className="card-body w-full">
          <span className="text-lg font-bold">{totalQuantity} Items</span>


          <div className="my-4 w-full overflow-y-auto max-h-48">
            {miniCartItems.length === 0 ? (
              <p className="text-gray-500">Your cart is empty</p>
            ) : (
              miniCartItems.map((item) => (
                <div key={item.id} className="flex w-full items-center justify-between py-2 border-b border-gray-500 ">
                  <Link href={productRoute(item)} className="flex items-center">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-10 h-10 object-cover rounded"
                    />
                    <div className="ml-2">
                      <h3 className="font-semibold text-sm">{item.title}</h3>

                      <p className="text-xs">Qty: {item.quantity}</p>
                    </div>
                  </Link>
                  <div className="font-bold textarea-primary w-fit"><CurrencyFormatter amount={item.price * item.quantity} /></div>
                </div>
              ))
            )}
          </div>

          <span className="text-sm font-bold">
            Subtotal: <CurrencyFormatter amount={totalPrice} />
          </span>
          <div className="card-actions">
            <Link href={route('cart.index')} className="btn btn-primary btn-block">
              View cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MiniCartDropdown