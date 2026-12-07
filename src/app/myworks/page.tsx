import { pageMetadata } from "@/lib/site";
import AllWorks from "@/components/exhibition/all-works";
import "@/components/reference/myworks-original.css";
export const metadata = pageMetadata("All Works", "Projects, research, and technical publications by Muwon Lee (just_grassy).", "/myworks");
export default function Page() { return <AllWorks />; }
