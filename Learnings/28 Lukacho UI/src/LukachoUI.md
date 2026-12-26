First Install npm i clsx tailwind-merge framer-motion @tabler/icons-react

Then create @/utils/cn.ts
and add:
import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
return twMerge(clsx(inputs));
}

Then Create Component with the code given on the website
