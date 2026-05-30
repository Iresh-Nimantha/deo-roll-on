import { products as bottleData } from '../data';

export function BottleAssembler() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-900">Diaro Bottle Assemblies</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {bottleData.map((bottle) => (
          <div key={bottle.id} className="bg-white p-4 rounded-xl shadow-md border border-gray-100 flex flex-col items-center">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">Bottle {bottle.id}</h2>
            <div className="relative w-48 h-64 flex justify-center items-center">
              <img
                src={bottle.bottle}
                alt={`Bottle ${bottle.id}`}
                className="absolute top-0 left-0 w-full h-auto"
                referrerPolicy="no-referrer"
              />
              <img
                src={bottle.cap}
                alt={`Cap ${bottle.id}`}
                className="absolute top-0 left-0 w-[127px] pl-[3px] ml-[31px] mb-[500px] h-[139.7px] mt-[9px]"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="mt-4 text-sm text-gray-500">Assembled Bottle {bottle.id}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
