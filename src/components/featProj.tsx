import { Link } from "react-router-dom";

export default function Featured() {
    return (
        <div className="flex flex-col m-5">
            <div className="flex flex-row justify-between">
                <p className="font-semibold text-xl">Featured Projects</p>
                <Link to="/projects" className="font-semibold text-xl bg-accent text-background rounded-full w-[10vw] h-[5vh] flex justify-center items-center">
                    Learn More
                </Link>
            </div>
        </div>
    )
}