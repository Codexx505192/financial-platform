export default function Form(){
    return(
        <div className="questions_block">
               <p className="txt53">
                ЕСТЬ ВОПРОСЫ?
               </p>

               <p className="txt54">ПРЕДЛОЖЕНИЯ?</p>

               <form>
                <div className="frm_b">
                
                <div className="inp_bi">
                  <p className="txt55">ВАШЕ ИМЯ</p>
                  <input type="text" className="inp3" placeholder="Ваше имя"/>
                </div>

                 <div className="inp_bi">
                  <p className="txt55">СПОСОБ СВЯЗИ</p>
                  <input type="text" className="inp3" placeholder="Телефон Telegram"/>
                </div>

                <div className="inp_bi">
                  <p className="txt55">ВАШ ВОПРОС / ПРЕДЛОЖЕНИЕ</p>
                  <textarea name="tt" placeholder="Ваш вопрос / предложение" id=""></textarea>
                </div>

                <button className="btn13">
                  Отправить
                </button>
               </div>
               </form>
               
               <div className="form_bottom">
                 <div className="form_bottom_itm">
                  <p className="txt56">
                    Добавим ваш асик/  <br />
                    GPU/ CPU в майнинг-  <br />
                    калькулятор
                  </p>
                 </div>
                 
                 <div className="form_bottom_itm">
                  <p className="txt56">
                    Напишем статью   <br />
                    под ваш <br /> 
                    запрос  <br/>
                  </p>
                 </div>

                 <div className="form_bottom_itm">
                  <p className="txt56">
                    Разместим вашу   <br />
                     компанию <br />
                   в рейтинге
                  </p>
                 </div>

                  <div className="form_bottom_itm">
                  <p className="txt56">
                   Разместим вашу <br />
                   компанию в каталоге  <br />
                   организаций
                  </p>
                 </div>
                 
               </div>
              </div>
    )
}