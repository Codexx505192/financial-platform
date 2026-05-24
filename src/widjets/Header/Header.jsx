import Link from "next/link";
import { useState } from "react";

export default function Header(){
const [openMenu, setOpenMenu] = useState(false)

    return(
         <header>
            <div className="header_left">
              <div className="header_logo">
                <img src="./img/logo.png" alt="logo" />
              </div>
            </div>

            <div className="header_centr">
              <div className="header_itm">
                <p className="txt1">Каталог организаций</p>

                <ul className="ul_header">
                  <li>
                    <div className="icn">
                      <img src="./img/icon.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                   Продажа  <br />
                    оборудования
                  </Link>
                  </li>

                   <li>
                    <div className="icn">
                      <img src="./img/icon.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                   Майнинг-пулы
                  </Link>
                  </li>
                  
                   <li>
                    <div className="icn">
                      <img src="./img/icon.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                   Майнинг-отели
                  </Link>
                  </li>

                   <li>
                    <div className="icn">
                      <img src="./img/icon.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                  Криптобиржи
                  </Link>
                  </li>
                   
                   <li>
                    <div className="icn">
                      <img src="./img/icon.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                  Сервисные центры
                  </Link>
                  </li>

                   <li>
                    <div className="icn">
                      <img src="./img/icon.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                  Криптокошельки
                  </Link>
                  </li>

                   <li>
                    <div className="icn">
                      <img src="./img/icon.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                  Производители асиаков
                  </Link>
                  </li>
                </ul>
              </div>
                
                <div className="header_itm">
                <p className="txt1">Рейтинги в майнинге</p>

                <ul className="ul_header">
                  <li>
                    <div className="icn">
                      <img src="./img/icon2.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                   Техника <br />
                    и оборудования
                  </Link>
                  </li>

                   <li>
                    <div className="icn">
                      <img src="./img/icon2.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                   Продажи и услуги
                  </Link>
                  </li>

                   <li>
                    <div className="icn">
                      <img src="./img/icon2.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                   Инструменты <br />
                   и сервисы
                  </Link>
                  </li>

                    <li>
                    <div className="icn">
                      <img src="./img/icon2.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                  Криптовалюты <br />
                  и токены
                  </Link>
                  </li>
                </ul>
              </div>

                <div className="header_itm">
                <p className="txt1">Майнинг-калькулятор</p>

                <ul className="ul_header">
                  <li>
                    <div className="icn">
                      <img src="./img/icon4.png" alt="" />
                    </div>

                  <Link href="/asic" className="lnk">
                   ASIC-майнеры
                  </Link>
                  </li>

                   <li>
                    <div className="icn">
                      <img src="./img/icon4.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                  GPU
                  </Link>
                  </li>

                   <li>
                    <div className="icn">
                      <img src="./img/icon4.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                   CPU
                  </Link>
                  </li>

                    <li>
                    <div className="icn">
                      <img src="./img/icon_tg.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                  Калькулятор в телеграмм
                  </Link>
                  </li>
                </ul>
              </div>

               <div className="header_itm">
                <p className="txt1">Статьи</p>

                <ul className="ul_header">
                  <li>
                    <div className="icn">
                      <img src="./img/icon5.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                  Новости
                  </Link>
                  </li>

                   <li>
                    <div className="icn">
                      <img src="./img/icon5.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                  Майнинг
                  </Link>
                  </li>

                   <li>
                    <div className="icn">
                      <img src="./img/icon5.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                   Криптовалюты
                  </Link>
                  </li>

                    <li>
                    <div className="icn">
                      <img src="./img/icon5.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                  Инструменты <br />
                  и сервисы
                  </Link>
                  </li>

                    <li>
                    <div className="icn">
                      <img src="./img/icon5.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                  Инвестиции
                  </Link>
                  </li>

                    <li>
                    <div className="icn">
                      <img src="./img/icon5.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                  Новичкам
                  </Link>
                  </li>

                    <li>
                    <div className="icn">
                      <img src="./img/icon5.png" alt="" />
                    </div>

                  <Link href="#" className="lnk">
                  Разное
                  </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="header_right">
              <button className="btn">
                <Link href="#" className="lnk2">
                СВЯЗАТЬСЯ С НАМИ
                </Link>
              </button>


              <div className="header_menu">
                <ul className={`header_list ${openMenu ? "active" : ""}`}>
                  <li>
                    <Link href="#" className="lnk_ip">
                    Продажа оборудования
                    </Link>
                  </li>

                    <li>
                    <Link href="#" className="lnk_ip">
                    Майнинг-пулы
                    </Link>
                  </li>

                  <li>
                    <Link href="#" className="lnk_ip">
                    Майнинг-отели
                    </Link>
                  </li>

                    <li>
                    <Link href="#" className="lnk_ip">
                    Криптобиржи
                    </Link>
                  </li>

                    <li>
                    <Link href="#" className="lnk_ip">
                    Сервисные центры
                    </Link>
                  </li>

                    <li>
                    <Link href="#" className="lnk_ip">
                    Калькуляторы доходности
                    </Link>
                  </li>

                    <li>
                    <Link href="#" className="lnk_ip">
                    Криптокошельки
                    </Link>
                  </li>

                    <li>
                    <Link href="#" className="lnk_ip">
                    Производители асиаков
                    </Link>
                  </li>

                    <li>
                    <Link href="#" className="lnk_ip">
                    Техника и оборудования
                    </Link>
                  </li>

                    <li>
                    <Link href="#" className="lnk_ip">
                    Продажа и услуги
                    </Link>
                  </li>

                    <li>
                    <Link href="#" className="lnk_ip">
                    Инструменты и сервисы
                    </Link>
                  </li>

                    <li>
                    <Link href="#" className="lnk_ip">
                    Криптовалюты и токены
                    </Link>
                  </li>

                    <li>
                    <Link href="#" className="lnk_ip">
                    ASIC-майнеры
                    </Link>
                  </li>

                   <li>
                    <Link href="#" className="lnk_ip">
                    GPU
                    </Link>
                  </li>

                   <li>
                    <Link href="#" className="lnk_ip">
                    CPU
                    </Link>
                  </li>

                   <li>
                    <Link href="#" className="lnk_ip">
                    Калькулятор в телеграмм
                    </Link>
                  </li>

                   <li>
                    <Link href="#" className="lnk_ip">
                    Новости
                    </Link>
                  </li>


                   <li>
                    <Link href="#" className="lnk_ip">
                    Майнинг
                    </Link>
                  </li>

                   <li>
                    <Link href="#" className="lnk_ip">
                   Криптовалюты
                    </Link>
                  </li>


                   <li>
                    <Link href="#" className="lnk_ip">
                    Инструменты и сервисы
                    </Link>
                  </li>


                   <li>
                    <Link href="#" className="lnk_ip">
                    Инвестиции
                    </Link>
                  </li>

                   <li>
                    <Link href="#" className="lnk_ip">
                  Новичкам
                    </Link>
                  </li>

                   <li>
                    <Link href="#" className="lnk_ip">
                    Разное
                    </Link>
                  </li>

                   <li className="close" onClick={() => setOpenMenu(false)}>
                    ❌
                   </li>
                </ul>

                <button className="header_btn" onClick={() => setOpenMenu(!openMenu)}>
                  <img src="./img/burger.png" alt="menu" />
                </button>
              </div>

            </div>
           </header>
    )
}