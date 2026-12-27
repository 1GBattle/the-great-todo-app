import { TbHome2 } from "react-icons/tb";
import { CgCalendarDates } from "react-icons/cg";
import { GoTasklist } from "react-icons/go";
import { HiPlusCircle } from "react-icons/hi2";

export default function BottomNav() {
  return (
    <div className="outline outline-gray-300 h-16 w-full p-6 shadow-[0_-4px_8px_rgba(0,0,0,0.15)] flex justify-between items-center bg-white">
      <div>
        <button>
          <TbHome2 className="w-8 h-8" />
        </button>
      </div>
      <div>
        <button>
          <CgCalendarDates className="w-8 h-8" />
        </button>
      </div>
      <div>
        <button>
          <GoTasklist className="w-8 h-8" />
        </button>
      </div>
      <div>
        <button className="text-blue-400">
          <HiPlusCircle className="w-12 h-12" color="" />
        </button>
      </div>
    </div>
  );
}
