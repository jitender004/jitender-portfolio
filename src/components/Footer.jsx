import { ArrowUp } from "lucide-react";
import { profile } from "../data/portfolioData";

export default function Footer() {
  return <footer className="footer section-wrap"><span>© {new Date().getFullYear()} {profile.name}. Built with React.</span><a href="#home">Back to top <ArrowUp size={15} /></a></footer>;
}