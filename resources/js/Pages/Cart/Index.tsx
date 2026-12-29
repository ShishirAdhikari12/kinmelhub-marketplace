import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout"
import { GroupedCartItems, PageProps } from "@/types"
import { Head, Link } from "@inertiajs/react"

const Index = ({
  csrf_token,
  cartItems,
  totalPrice,
  totalQuantity,
}: PageProps<{ cartItems: Record<number, GroupedCartItems> }>) => {
  return (
    <AuthenticatedLayout>
      <Head title="Your Cart" />

      <div className="container mx-auto p-8 flex flex-col lg:flex-row gap-4">
        <div className="card flex-1 bg-white dark:bg-gray-800 order-2 lg:order-1">
          <div className="card-body">
            <h2 className="text-lg font-bold">
              Shopping Cart
            </h2>

            <div className="my-4">

              {Object.keys(cartItems).length === 0 && (
                <div>
                  You don't have any items yet.
                </div>
              )}
              {Object.values(cartItems).map((cartItem) => (
                <div key={cartItem.user.id}>
                  <div className="flex items-center justify-between pb-4 border-b border-gray-300 mb-4">

                    <Link href={"/"}
                      className="underline"
                    >
                      {cartItem.user.name}

                    </Link>

                  </div>

                </div>
              ))

              }

            </div>

          </div>
        </div>
        <div className="card bg-white dark:bg-gray-800 lg:min-w-65 order-1 lg:order-2">
          <div className="card-body">


          </div>

        </div>
      </div>

    </AuthenticatedLayout>
  )
}

export default Index