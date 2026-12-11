import { MoveRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import useGuestCart from '../hooks/useGuestCart'
import useServerCart from '../hooks/useServerCart'

const OrderSummary = () => {
    const {originalPrice,totalSaving, totalAmount} = useGuestCart(); 
    const { items } =useServerCart();
    console.log('items from order summary', items)
  
    const userFinalPrice = items?.reduce((total, item)=> total + item.priceSnapshot * item.quantity, 0) ?? 0
    
  
  return (
    <>
    <div className="mx-auto mt-6 max-w-4xl flex-1 space-y-6 lg:mt-0 lg:w-full">
                <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 sm:p-6">
                  <p className="text-xl font-semibold text-gray-900 dark:text-white">
                    Order summary
                  </p>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <dl className="flex items-center justify-between gap-4">
                        <dt className="text-base font-normal text-gray-500 dark:text-gray-400">
                          Original price
                        </dt>
                        <dd className="text-base font-medium text-gray-900 dark:text-white">
                         {originalPrice === 0 ? userFinalPrice : originalPrice}
                        </dd>
                      </dl>

                      <dl className="flex items-center justify-between gap-4">
                        <dt className="text-base font-normal text-gray-500 dark:text-gray-400">
                          Savings
                        </dt>
                        <dd className="text-base font-medium text-green-600">
                          {totalSaving}
                        </dd>
                      </dl>
                    </div>

                    <dl className="flex items-center justify-between gap-4 border-t border-gray-200 pt-2 dark:border-gray-700">
                      <dt className="text-base font-bold text-gray-900 dark:text-white">
                        Total
                      </dt>
                      <dd className="text-base font-bold text-gray-900 dark:text-white">
                        QAR{totalAmount}
                      </dd>
                    </dl>
                  </div>

                  <Link
                    href="/checkout"
                    className="flex w-full items-center justify-center rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-800 focus:outline-none focus:ring-4 focus:ring-primary-300 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
                  >
                    Proceed to Checkout
                  </Link>

                  <div className="flex items-center justify-center gap-2">
                    <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
                      or
                    </span>
                    <Link
                      href="/shop"
                      title=""
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary-700 underline hover:no-underline dark:text-primary-500"
                    >
                      Continue Shopping
                      <MoveRight />
                    </Link>
                  </div>
                </div>
              </div>
    </>
  )
}

export default OrderSummary