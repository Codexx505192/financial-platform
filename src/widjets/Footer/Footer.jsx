import Link from "next/link";

export default function Footer(){
    return(
        <footer>
                <p className="txt57">ТОП МАЙНИНГ</p>
                  
                  <div className="footer_bottom">
                    <div className="footer_l">
                      <p className="txt58">ПОДПИСАТЬСЯ НА НОВОСТИ</p>

                      <div className="eml_b">
                        <input type="email" className="inp4" placeholder="E-mail"/>
                      </div>

                      <p className="txt59">ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ</p>
                    </div>

                    <div className="footr_cn">
                      <div className="ftr_itm">
                      <ul className="ul3">
                        <li>
                          <Link href="#" className="lnk12">
                         МАЙНИНГ-КАЛЬКУЛЯТОР
                         </Link>
                        </li>

                        <li>
                          <Link href="#" className="lnk12">
                          ASIC-МАЙНЕРЫ
                         </Link>
                        </li>

                        <li>
                          <Link href="#" className="lnk12">
                          GPU
                         </Link>
                        </li>

                        <li>
                          <Link href="#" className="lnk12">
                         CPU
                         </Link>
                        </li>

                        <li>
                          <Link href="#" className="lnk12">
                          TELEGRAM
                          </Link>
                        </li>
                      </ul>
                      </div>
                             
                       <div className="ftr_itm">
                      <ul className="ul3">
                        <li>
                          <Link href="#" className="lnk12">
                         РЕЙТИНГИ
                         </Link>
                        </li>

                        <li>
                          <Link href="#" className="lnk12">
                          СТАТЬИ
                         </Link>
                        </li>

                        <li>
                          <Link href="#" className="lnk12">
                          КАТАЛОГ ОРГАНИЗАЦИЙ
                         </Link>
                        </li>

                        <li>
                          <Link href="#" className="lnk12">
                          SITE MAP
                         </Link>
                        </li>

                        <li>
                         © 2024 ТОП-МАЙНИНГ
                        </li>
                      </ul>
                      </div>
      
                    </div>
                     
                     <div className="btn_top">
                      <Link href="#" className="tp">
                          ^
                      </Link>
                     </div>
                  </div>
              </footer>
    )
}