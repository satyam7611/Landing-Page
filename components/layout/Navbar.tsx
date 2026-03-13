import Link from "next/link";
import { Button } from "../ui/button";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
const Navbar = () => {
  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Program", href: "#program" },
    { name: "Plan", href: "#plan" },
    { name: "Blog", href: "#blog" },
   
  ];

  return (
    <nav className="w-full  text-white fixed top-0 left-0 z-50 bg-black/80 backdrop-blur">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-6 ">
        <h1 className="text-green-500 font-bold text-2xl">GetFits</h1>
        {/* desktop */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <Link key={item.name} href={item.href}>
              {item.name}
            </Link>
          ))}
          <Button className="bg-green-500 hover:bg-green-600 cursor-pointer">
            Join Now
          </Button>
        </div>

        {/* mobile */}
        <div className="md:hidden flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Menu className="cursor-pointer" />
            </SheetTrigger>
            <SheetContent side="right" className="text-white">
              <VisuallyHidden>
                <SheetTitle>Menu</SheetTitle>
              </VisuallyHidden>

              <div className=" flex flex-col  gap-3 mt-10 px-2">
                {navItems.map((item) => (
                  <Link key={item.name} href={item.href}>
                    {item.name}
                  </Link>
                ))}
                <Button className="hover:cursor-pointer ">Join Now</Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
