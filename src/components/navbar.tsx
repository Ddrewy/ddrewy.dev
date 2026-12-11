export default function Navbar() {
    return (
        <div className="flex flex-row justify-between bg-navbar/50 sticky top-0 backdrop-blur-3xl">
            <a href="/" className=" m-3 font-bold text-xl">DDREW.Y</a>
            <div className="flex flex-row justify-center items-center">
                <a href="" className="m-2">
                    Resume
                </a>
                <a href="https://www.linkedin.com/in/deandrew-yoandra/" className="m-2">
                    LinkedIn
                </a>
            </div>
        </div>
    )
}