import dynamic from "next/dynamic";

const Image  = dynamic(() => import("./Image").then((mod) => mod.Image), { ssr: true });
const Badge  = dynamic(() => import("./Badge").then((mod) => mod.Badge), { ssr: true });
const Card  = dynamic(() => import("./Card").then((mod) => mod.Card), { ssr: true });

export { Image, Badge, Card };  