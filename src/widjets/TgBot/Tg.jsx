import Link from "next/link";

export default function TgBot(){
    return(
        <div className="calcutator_tg_block">
              <div className="calc_tg_left">
                <p className="txt32">
                  САМЫЙ Удобный
                </p>

                <p className="txt33">
                  КАЛЬКУЛЯТОР <br />
                  В TELEGRAM
                </p>
                
                <p className="txt34">
                  Также вы можете рассчитать доходность  <br />
                   вашего устройства в нашем Telegram-канале
                </p>


                <button className="btn8">
      
                  <Link href="#" className="lnk6">
                  в Telegram
                  </Link>
                </button>
              </div>

              <div className="tg_right">
                <img src="./img/tg_right.png" alt="" />
              </div>
            </div>
    )
}