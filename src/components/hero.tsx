export default function Hero() {
    let branch;
    return (
        <div className="w-full h-[80vh]">
            <div className="flex flex-col w-full h-[50vh] flex justify-center items-center mx-auto">
                <div className="flex flex-col justify-center items-center mx-auto m-10">
                    <h1 className="text-8xl text-foreground font-bold">Deandrew Yoandra</h1>
                    <p className="text-xl text-muteText font-semibold">Computer Science (COMPA1) Student @ UNSW</p>
                </div>
                <div className="flex flex-row h-[5vh]">
                    <a href="#projects" 
                    className="rounded-full bg-accent text-background justify-center items-center flex w-[10vw] h-[5vh] font-semibold text-2xl">
                        Projects
                    </a>
                    <div className="flex flex-row justify-between items-center mx-auto">
                        <img src="github.svg" className="w-8 h-8"/>
                        <p className="text-xl">Latest Push : {branch}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}