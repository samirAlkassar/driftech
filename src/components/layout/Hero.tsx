import { twMerge } from "tailwind-merge"
import { Button } from "../ui/Button"
import { Container } from "../ui/container"

export const Hero = () => {
    return (
          <Container className="flex flex-col lg:gap-12 md:gap-10 gap-8 lg:mt-[calc(230px-170px)] md:mt-[50px] mt-[30px] pb-12">
                <div className="flex flex-col gap-5">
                <h1 className="lg:text-5xl/[53px] sm:text-4xl/normal text-4xl/snug font-semibold text-offwhite-cold font-inter tracking-wide max-w-xl md:max-w-full">
                    Drive Today, Pay Your Way, 
                    <br className="md:block hidden"/>Enjoy Every Mile </h1>

                <p className="font-normal lg:text-2xl/[150%] md:text-lg/normal text-sm/normal text-offwhite-cold  font-inter tracking-wide max-w-md md:max-w-full">
                    From sedans  to SUVs, find your perfect car with great 
                    <br className="md:block hidden"/> deals and flexible financing.</p>
                </div>

                <form className="flex gap-5 items-start lg:max-w-[600px] max-w-[465px]">
                    <input 
                        type="text" 
                        placeholder="Find Your Dream Car"
                        className={twMerge("lg:rounded-xl rounded-lg outline-text-offwhite-cold outline-[1.39px] ",
                            "lg:py-[10px] lg:px-[22.19px] p-3 text-white font-inter font-medium lg:text-lg/normal text-md w-full"
                        )} />
                    <Button size="small" variant="primary">
                        <img src="./src/assets/icons/search-normal.svg" alt="search" className="" />
                    </Button>
                </form>

                <div className="flex md:gap-8 gap-4">
                <Button size="large" variant="primary">Create Account</Button>
                <Button size="large" variant="ghost">Create Account</Button>
                </div>
          </Container>


    )
}