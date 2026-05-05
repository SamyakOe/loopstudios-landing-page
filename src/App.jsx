import hamburgerIcon from "./assets/icon-hamburger.svg";
import closeIcon from "./assets/icon-close.svg";
import mobileHero from "./assets/mobile/image-hero.jpg";
import desktopHero from "./assets/desktop/image-hero.jpg";
import imageInteractive from "./assets/mobile/image-interactive.jpg";
import facebookIcon from "./assets/icon-facebook.svg";
import twitterIcon from "./assets/icon-twitter.svg";
import pinterestIcon from "./assets/icon-pinterest.svg";
import instagramIcon from "./assets/icon-instagram.svg";
import logo from "./assets/logo.svg";
import { creationsMobile, creationsDesktop } from "./Creation";
import { useState } from "react";
function App() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  function toggleMenu() {
    setMenuOpen((prev) => !prev);
  }
  return (
    <div>
      <div className=" absolute top-0 left-0 w-full flex justify-between items-center h-18 px-6 sm:px-34 pt-4 sm:pt-12 z-5">
        <img src={logo} alt="logo" className="h-6 object-contain" />
        <img
          src={hamburgerIcon}
          className="h-4 object-cover cursor-pointer sm:hidden"
          onClick={toggleMenu}
        />
        <div className="sm:flex gap-6 items-center text-sm font-josefin text-white  hidden ">
          <span className="hover:border-b-2 hover:cursor-pointer">About</span>
          <span className="hover:border-b-2 hover:cursor-pointer ">Careers</span>
          <span className="hover:border-b-2 hover:cursor-pointer ">Events</span>
          <span className="hover:border-b-2 hover:cursor-pointer ">Products</span>
          <span className="hover:border-b-2 hover:cursor-pointer ">Support</span>
        </div>
      </div>
      {isMenuOpen && (
        <div className="bg-black z-200 absolute w-full">
          <div className="bg-black  w-full flex justify-between items-center h-18 p-6 pt-8 ">
            <img src={logo} alt="logo" className="h-6 object-contain" />
            <img
              src={closeIcon}
              className="h-full object-cover cursor-pointer"
              onClick={toggleMenu}
            />
          </div>
          <div className="flex flex-col uppercase font-josefin text-white font-light h-screen mt-30">
            <span className=" pl-6 pb-4">About</span>
            <span className=" pl-6 pb-4">Careers</span>
            <span className=" pl-6 pb-4">Events</span>
            <span className=" pl-6 pb-4">Products</span>
            <span className=" pl-6 pb-4">Support</span>
          </div>
        </div>
      )}
      <div className="relative">
        <img src={mobileHero} className="-z-100 sm:hidden block w-full" />
        <img src={desktopHero} className="-z-100 hidden sm:block w-full" />
        <p className="absolute top-30 text-white mt-30 sm:mt-18 border-white border-2 font-josefin font-light text-4xl sm:text-6xl p-6 mx-6 sm:mx-34 sm:w-140">
          IMMERSIVE EXPERIENCES THAT DELIVER
        </p>
      </div>
      <div className="p-6 sm:p-34 sm:relative">
        <img src={imageInteractive} className=" sm:w-4/6" />
        <div className=" mt-12 sm:absolute top-62 right-34 sm:w-3/8 z-100 bg-white sm:p-18 sm:pr-0">
          <p className="font-josefin text-3xl sm:text-4xl text-center sm:text-left font-light  ">
            THE LEADER IN INTERACTIVE VR
          </p>
          <p className="font-alata text-center sm:text-left text-sm text-gray-400 p-2 sm:p-0 mt-2 sm:mt-4">
            Founded in 2011, Loopstudios has been producing world-class virtual
            reality projects for some of the best companies around the globe.
            Our award-winning creations have transformed businesses through
            digital experiences that bind to their brand.
          </p>
        </div>
      </div>
      <div className="mt-12 sm:mt-6 p-6 sm:px-34">
        <div className="block sm:flex items-center justify-between">
          <p className="font-josefin text-3xl sm:text-4xl text-center sm:text-left font-light  ">
            OUR CREATIONS
          </p>
          <div className="font-alata text-base text-center font-light border-2 border-black p-2 pr-10 pl-10 tracking-[0.2em] hidden sm:block hover:cursor-pointer hover:bg-black hover:text-white">
            SEE ALL
          </div>
        </div>
        <div className="pt-8 sm:hidden">
          {creationsMobile.map((creation, index) => (
            <div key={index} className="relative pb-6 ">
              <img
                src={creation.url}
                alt={creation.name}
                className="object-contain"
              />
              <p className="absolute bottom-10 min-w-1/5 max-w-1/2 max-h-1/2 min-h-1/3  text-white font-josefin left-4 text-2xl/6 font-light">
                {creation.name}
              </p>
            </div>
          ))}
        </div>
        <div className="pt-16 hidden sm:grid grid-cols-4 gap-6">
          {creationsDesktop.map((creation, index) => (
            <div key={index} className="relative  hover:cursor-pointer  group">
              <img
                src={creation.url}
                alt={creation.name}
                className="object-contain group-hover:opacity-50"
              />
              <p className="absolute bottom-6 max-h-1/2 text-white font-josefin left-6 text-2xl/6 font-light group-hover:text-black">
                {creation.name}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center mb-20">
        <div className="font-alata text-base text-center font-light border-2 border-black p-2 pr-10 pl-10 tracking-[0.2em] sm:hidden">
          SEE ALL
        </div>
      </div>


      <div className="bg-black pt-10 pb-15 gap-8 flex flex-col sm:flex-row justify-center sm:justify-between items-center sm:px-34">
        <div className="flex flex-col justify-center  items-center sm:items-start">
          <img
            src={logo}
            alt="logo"
            className="w-35 sm:w-30 object-contain mt-2 sm:mt-0 mb-6"
          />
          <div className="flex flex-col justify-center items-center text-base sm:text-xs sm:flex-row gap-4 sm:gap-6">
            <span className="text-white  font-alata hover:border-b-2 hover:cursor-pointer">About</span>
            <span className="text-white  font-alata hover:border-b-2 hover:cursor-pointer">Careers</span>
            <span className="text-white  font-alata hover:border-b-2 hover:cursor-pointer">Events</span>
            <span className="text-white  font-alata hover:border-b-2 hover:cursor-pointer">
              Products
            </span>
            <span className="text-white  font-alata hover:border-b-2 hover:cursor-pointer">Support</span>
          </div>
        </div>
        <div className="flex flex-col justify-center  items-center sm:items-end">
          <div className="flex gap-4 mb-6 sm:justify-end sm:h-6 ">
            <img src={facebookIcon} alt="facebook icon" className=" hover:border-b-2 hover:cursor-pointer border-white pb-2"/>
            <img src={twitterIcon} alt="twitter icon" className="hover:border-b-2 hover:cursor-pointer border-white pb-2"/>
            <img src={pinterestIcon} alt="pinterest icon" className="hover:border-b-2 hover:cursor-pointer border-white pb-2"/>
            <img src={instagramIcon} alt="instagram icon" className="hover:border-b-2 hover:cursor-pointer border-white pb-2"/>
          </div>
          <div className="text-gray-400 font-alata  sm:text-xs">
            © 2021 Loopstudios. All rights reserved.
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;
