import { Children } from "react"

export default function Button({children, ...props}) {
        const classes = "w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600"
    return(
        <button className={classes} {...props}>
                {children}
        </button>
    )
}