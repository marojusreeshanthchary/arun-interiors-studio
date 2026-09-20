import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site";
export const Route = createFileRoute("/")({
  head:()=>({meta:[{title:"The Arun Interiors — Interior Designers in Hyderabad"},{name:"description",content:"Premium interior design, execution, renovation and space planning for homes and businesses across Hyderabad."},{property:"og:title",content:"The Arun Interiors — Hyderabad"},{property:"og:description",content:"Spaces designed around you. Thoughtful interior design and execution across Hyderabad."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary_large_image"}],links:[{rel:"canonical",href:"/"}]}),
  component:HomePage,
});