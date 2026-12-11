const Layout = ({children} : {children: React.ReactNode}) => {
    return (
        <div className =
        "bg-background w-screen h-fit font-quicksand text-foreground"
        >
            <div>{children}</div>
        </div>
    )
}

export default Layout;