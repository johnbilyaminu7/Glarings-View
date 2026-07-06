import {LuMapPin} from "react-icons/lu";

const Footer = () => {
  return (
    <footer className=" w-full  bg-[#0F172A] text-slate-400 py-4 md:px-12 border-t border-slate-900 ">
      <div className="hidden md:flex smax-w-4xl mx-auto flex-col items-center gap-4 px-4">
      <p className="text-l text-center justify-center mb-2 flex flex-row "> <LuMapPin className="mt-1 "/><span> No. 21 Bitam Road close to Maiduguri International School. Damboa Road, Maiduguri</span></p> 
    </div>
      <p className="text-sm text-center">@Developed by Billgraphix @ {new Date().getFullYear()} Glaring View Concepts Limited. All right reserved.</p>
    </footer>
  )
}

export default Footer
