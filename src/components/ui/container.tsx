import {twMerge} from "tailwind-merge"

export const Container = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  return (
    <div className={twMerge("max-w-[80rem] mx-auto lg:px-8 md:px-10 px-8", className)}>
      {children}
    </div>
  )
}