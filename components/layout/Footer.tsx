import { FaRegCopyright } from "react-icons/fa";

const Footer=()=>{
    return (
      <section className="text-white  flex justify-center  bg-slate-900">
      
        <div className="max-w-7xl mx-auto flex items-center gap-3 py-3">
              <FaRegCopyright  />
             <span > All Rights Reserved 2026</span>
        </div>
      </section>
    )
}

export default Footer;