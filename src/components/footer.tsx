export default function Footer() {
    const year:Date = new Date(); 

    return (
        <div className="flex flex-row justify-between min-h-screen bg-navbar/50">
            <div/>
            <p>{year.getFullYear()} Ddrewy</p>
            <div className="">
                <a href="mailto:askjsa@gmail.com" className="m-2">
                    Email
                </a>
                <a href="https://www.linkedin.com/in/deandrew-yoandra/" className="m-2">
                    LinkedIn
                </a>
                <a href="https://github.com/Ddrewy" className="m-2">
                    GitHub
                </a>
            </div>
        </div>
    )
}