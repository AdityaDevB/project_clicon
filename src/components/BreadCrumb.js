"use client";
import { usePathname } from "next/navigation";

export default function BreadCrumb(){
    const pathname = usePathname();
    const paths = pathname.split('/').filter(Boolean)
    return(
        <div>
            Home
            {paths.map((path , index) =>
                <span key={index}> &gt; {path}</span>
            )}
        </div>
    )
}