import React from 'react'

const Page = () => {
  return (
    <div>
      <div className="flex font-sans">
        <div className="flex-none w-56 relative">
          <img
            src="/kid.jfif"
            alt="Kids Jumpsuit"
            className="absolute inset-0 w-full h-full object-cover rounded-lg"
            loading="lazy"
          />
        </div>
        <form className="flex-auto p-6">
          <div className="flex flex-wrap">
            <h1 className="flex-auto font-medium text-gray-900">Kids Jumpsuit</h1>
            <div className="w-full flex-none mt-2 order-1 text-3xl font-bold text-violet-600">$39.00</div>
            <div className="text-sm font-medium text-slate-400">In stock</div>
          </div>

          <div className="flex items-baseline mt-4 mb-6 pb-6 border-b border-slate-200">
            <div className="space-x-2 flex text-sm font-bold">
              <label>
                <input type="radio" name="size" value="s" /> S
              </label>
              <label>
                <input type="radio" name="size" value="m" /> M
              </label>
            </div>
          </div>

          <div className="flex">
            <button type="button" className="px-4 py-2 bg-violet-600 text-white rounded">Add to cart</button>
            <button type="button" className="px-4 py-2 bg-violet-600 text-white rounded ml-2">Buy</button>
          </div>

          <div className="flex">
            <button type="button" className="px-3 py-4 bg-violet-600 text-white rounded m-3">About stuff</button>
          </div>
          <body style={{
            backgroundImage: "url('/mountain7.jfif')",
            backgroundSize: "300px 300px",
            backgroundPosition: "center",
            height: "50vh"
          }}>
            <div className="flex items-center justify-center h-full">
              <h1 className="text-4xl font-bold text-yellow">Welcome to Our Store</h1>
            </div>
          </body>
        </form>
      </div>
    </div>
  )
}

export default Page