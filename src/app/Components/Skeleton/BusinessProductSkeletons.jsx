"use client";
import { Edit, Share2, Trash2 } from "react-feather";

export default function BusinessProductSkeletons({ range }) {
  let numberOfSkeletons = [];
  let control = 0;
  while (control < range) {
    numberOfSkeletons.push(control);
    control += 1;
  }

  return (
    <div className="grid grid-cols-1 min-[400px]:grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 mt-6">
      {numberOfSkeletons.map((val) => (
        <div key={val} className="rounded-lg shadow-2xl ">
          <div className="cursor-pointer flex flex-col h-full rounded-2xl ">
            <div className="w-full h-48 flex items-center justify-center overflow-hidden transition-colors duration-300 bg-neutral-900 rounded-tr-lg rounded-tl-lg animate-pulse">
              <div className="w-full h-full object-contain rounded-t-2xl"></div>
            </div>
            <div className="flex-1 p-2 flex flex-col justify-between bg-neutral-950/50 shadow-lg rounded-br-lg rounded-bl-lg">
              <div>
                <h3 className="font-semibold text-lg line-clamp-2 mb-1 truncate bg-neutral-700 h-2 rounded-md"></h3>
                <p className="font-medium text-neutral-700 text-sm truncate bg-neutral-800 h-1 rounded-md w-[50%]"></p>
              </div>
              <div className="flex items-center justify-between mt-4 gap-2">
                <div className="flex items-center gap-2">
                  <button
                    className={`p-2 "flex items-center justify-center gap-2 font-semibold transition-colors duration-200 rounded-full" bg-neutral-800/50  rounded-full`}
                  >
                    <Share2 opacity={0} size={16} />
                  </button>
                  <button
                    className={`p-2 flex items-center justify-center gap-2 font-semibold transition-colors duration-200 rounded-full bg-neutral-800/50 `}
                  >
                    <Edit opacity={0} size={16} />
                  </button>
                </div>

                <button className="text-danger hover:text-red-500 bg-neutral-800/50  p-2 rounded-full transition-colors">
                  <Trash2 opacity={0} size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
