import { useState } from "react";
import Link from "../Link/Link";
import { RiMenu2Line } from "react-icons/ri";
import { IoMdClose } from "react-icons/io";

const NavBar = () => {
    const [open, setOpen] = useState(false)
  const routes = [
    { id: 1, path: "/", name: "Home" },
    { id: 2, path: "/about", name: "About" },
    { id: 3, path: "/services", name: "Services" },
    { id: 4, path: "/contact", name: "Contact" },
    { id: 5, path: "*", name: "NotFound" },
  ];

  return (

  

    <nav className="text-black bg-amber-300">
        <div className=" md:hidden text-2xl" onClick={() => setOpen(!open)}>
                {
                    open === true ? 
                    <IoMdClose></IoMdClose>
                    : <RiMenu2Line></RiMenu2Line>
                }
                
            </div>
      <ul className={`md:flex absolute bg-yellow-300 duration-1000 px-5 mr-5
      md:static
      ${open ? 'top-6' : '-top-60'}`
      }>
        {
            routes.map(route => <Link key={route.id} route={route}></Link>) 
        
        }
      </ul>
    </nav>
  );
};

export default NavBar;
