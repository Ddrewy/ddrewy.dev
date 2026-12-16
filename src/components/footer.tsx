export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="z-50 w-full mt-auto">
            <div
                style={{
                    WebkitMaskImage: "url('/footer.svg')",
                    maskImage: "url('/footer.svg')",
                    WebkitMaskSize: "100% 100%",
                    maskSize: "100% 100%",
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                }}
                className="w-full h-[10vh] bg-navbar/75 backdrop-blur-md flex items-end"
            >
                <div className="w-full grid grid-cols-3 items-center px-6 pb-1">
                    <div />
                    <p className="text-center text-lg">© {year} Ddrewy</p>

                    <div className="flex flex-row justify-end items-center gap-4">
                        <a href="mailto:your@email.com">
                            <img src="mail.svg" className="w-8 h-8"/>
                        </a>
                        <a href="https://www.linkedin.com/in/deandrew-yoandra/">
                            <img src="linkedin.svg" className="w-8 h-8"/>
                        </a>
                        <a href="https://github.com/Ddrewy/">
                            <img src="github.svg" className="w-8 h-8"/>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
