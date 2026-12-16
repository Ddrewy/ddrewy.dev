export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full">
            <nav
                style={{
                    WebkitMaskImage: "url('/header.svg')",
                    maskImage: "url('/header.svg')",
                    WebkitMaskSize: "100% 100%",
                    maskSize: "100% 100%",
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                }}
                className="bg-navbar/75 w-full h-[10vh] backdrop-blur-3xl"
            >
                <div className="flex flex-row justify-between items-center px-4 pt-2">
                    <a href="/" className="font-bold text-xl">DDREW.Y</a>
                    <div className="flex flex-row items-center gap-4">
                        <a href="/ctf">
                            {/* <img src="vault.svg" className="w-8 h-8"/> */}
                            <p className="font-bold text-3xl">CTF</p>
                        </a>
                        <a href="/resume.pdf" download="Deandrew_Resume.pdf">
                            <img src="file.svg" className="w-8 h-8"/>
                        </a>
                        <a href="https://www.linkedin.com/in/deandrew-yoandra/">
                            <img src="linkedin.svg" className="w-8 h-8"/>
                        </a>
                    </div>
                </div>
            </nav>
        </header>
    );
}
