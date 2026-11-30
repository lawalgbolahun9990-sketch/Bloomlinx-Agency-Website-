export type ProofItem = {
  id:string;
  status:"verified"|"placeholder";
  placeholder?:boolean;
  title?:string;
  category?:string;
  summary?:string;
  value?:string;
  label?:string;
  quote?:string;
  attribution?:string;
  name?:string;
};

export const caseStudies:ProofItem[]=[];
export const results:ProofItem[]=[];
export const testimonials:ProofItem[]=[];
export const clientLogos:ProofItem[]=[];
