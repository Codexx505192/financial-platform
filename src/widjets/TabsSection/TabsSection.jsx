import Button from "../Button/Button";


export default function TabsSection({active, onChange}){
    return(
        <section>
            <div className="container">
                <div className="inter_b">
    <Button
        isActive={active === "main"}
        onClick={() => onChange("main")}
    >
        Все
    </Button>

    <Button
        isActive={active === "news"}
        onClick={() => onChange("news")}
    >
        Новости
    </Button>

    <Button
        isActive={active === "mining"}
        onClick={() => onChange("mining")}
    >
        МАЙНИНГ
    </Button>

    <Button
        isActive={active === "crypto"}
        onClick={() => onChange("crypto")}
    >
        Криптовалюты
    </Button>

    <Button
        isActive={active === "tools"}
        onClick={() => onChange("tools")}
    >
        Инструменты и сервисы
    </Button>

    <Button
        isActive={active === "invest"}
        onClick={() => onChange("invest")}
    >
        Инвестиций
    </Button>

    <Button
        isActive={active === "beginner"}
        onClick={() => onChange("beginner")}
    >
        Новичкам
    </Button>

    <Button
        isActive={active === "other"}
        onClick={() => onChange("other")}
    >
        Разное
    </Button>
</div>
            </div>
        </section>
    )
}