import Btn from "@/widjets/Btn/Btn";


export default function TabsSection({active, onChange}){
    return(
        <section>
            <div className="container">
                <div className="inter_b">
                <Btn sActive={active == "main"} onClick={() => onChange("main")}>
                    Все
                </Btn>

                <Btn sActive={active == "feedback"} onChange={() => onChange("feedback")}>
                    Новости
                </Btn>
                </div>
            </div>
        </section>
    )
}