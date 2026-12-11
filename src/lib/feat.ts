interface tag {
    name: string, 
    color: string
}

interface featured{
    name:string, 
    tag: tag[],
    description: string, 
    link ?: string
}

export const feat: featured[] = [
    {
        name: "PromptStructor", 
        tag: [
        {
            name: "Finalist", 
            color: "red"
        },
        {            
            name: "Hackathon",
            color: "pink"
        }, 
        {
            name: "Collab", 
            color: "green"
        }], 
        description: "A project for CSESoc Hackathon, the theme is to fight/reduce consumersism." 
    }, 
    {
        name: "Fucora", 
        tag: [{
            name: "Personal Project", 
            color: "blue"
        }, 
        {
            name: "Multi Project Ecosystem", 
            color: "orange"
        }, 
        {
            name: "Collab", 
            color: "green"
        }], 
        description: "made on 2026H2, oriented for helping students(me) life easier",
        link: "fucora.app"
    }
]