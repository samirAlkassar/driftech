import { useState } from "react"
import {Button} from "../ui/Button"
import { Container } from "../ui/container"
import { twMerge } from "tailwind-merge";

type NavbarLinkType = { name: string; link: string };
type NavbarLinksType = NavbarLinkType[] ;

const navbarLinks : NavbarLinksType = [
    {name:"Home", link: "./"},
    {name:"Cars", link: "/cars"},
    {name:"My Finance Status", link: "/finance_status"},
    {name:"About", link: "/about"},
    {name:"Contact", link: "/contant"},
    {name:"Vlogs", link: "/vlogs"},
]

export const Navbar = () => {
    const [openModal, setOpenModal] = useState<boolean>(false);

    const toggleModal = () => {
        setOpenModal(!openModal)
    }
    return (
        <Container className="lg:py-12 md:py-10 py-8">
                <nav className="bg-white h-[75px] max-w-[1221px] flex items-center justify-between lg:rounded-2xl rounded-xl lg:py-4 lg:px-8 py-1 px-4">
                    <img src="./src/assets/logo-1.png" alt="Drifitech logo"/>
                    <ul className="gap-7 text-base/[29.25px] font-medium hidden lg:flex text-black"> 
                        {navbarLinks.map(({name, link})=> (
                                <li key={name} className="hover:text-gray-600 transition-colors duration-100"><a href={link}>{name}</a></li>
                        ))}
                    </ul>

                    <div className="lg:flex hidden gap-4">
                        <Button href="#">Login</Button>
                        <Button variant="primary" size="medium">Create Account</Button>
                    </div>
                    <Button 
                    variant="ghost" 
                    className="lg:hidden flex"
                    onClick={toggleModal}>
                        <img src="../../src/assets/icons/hamburger-menu-svgrepo-com.svg" alt="hamburger-menu" width="35px" /></Button>
                    
                </nav>
                <Modal openModal={openModal} toggleModal={toggleModal}/>
        </Container>

    )
}




const Modal = ({openModal, toggleModal}:{openModal:boolean, toggleModal: ()=> void}) => {
    return (
        <div className={twMerge("bg-white/30 backdrop-blur-sm lg:hidden block rounded-xl mt-2 transition-all absolute top-[115px] left-8 w-[calc(100vw-70px)] z-50 duration-300 ease-in-out ",
            openModal ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5 pointer-events-none"
        )}>
            <ul className="text-base/[29.25px] font-medium p-3 flex flex-col"> 
                {navbarLinks.map(({name, link})=> (
                        <a key={name} href={link} onClick={toggleModal} className="hover:text-gray-600 text-offwhite-worm transition-colors duration-100 w-full hover:bg-gray-300 rounded-md py-1 px-2 cursor-pointer">{name}</a>
                ))}
            </ul>
             <div className="flex flex-col gap-2 p-2 mt-2">
                <Button href="#" className="border border-offwhite-worm rounded-lg text-offwhite-worm">Login</Button>
                <Button variant="primary" size="large">Create Account</Button>
            </div>
        </div>
    )
}