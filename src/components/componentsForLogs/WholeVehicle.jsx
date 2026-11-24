import getContent from "./../../utils/getContent.js";
import getVehicleName from "./../../utils/getVehicleName.js";
export default function WholeVehicle({ vehicleConf = null, GETpressureLogs = null, GETaxleLogs = null  }) {
  if (vehicleConf) {
    return (
      <div className="vehicle wholeVehicle__vehicle">
        <div className="vehicle__commonProperty commonPropertyVehicle">
          <h2 className="commonPropertyVehicle__title titleVehicle">
            {getVehicleName(vehicleConf?.vehicle?.type)}
          </h2>
          <div className="tooltip commonPropertyVehicle__prop">
            <span className="tooltipText commonPropertyVehicle__description">
              Уникальный идентификатор ТС
            </span>
            {vehicleConf?.vehicle?.id}
          </div>
          {vehicleConf?.vehicle?.vehicleId ? (
            <div className="tooltip commonPropertyVehicle__prop">
              <span className="tooltipText commonPropertyVehicle__description">
                Уникальный идентификатор тягача ТС
              </span>
              {vehicleConf?.vehicle?.vehicleId}
            </div>
          ) : null}
          <div className="tooltip commonPropertyVehicle__prop">
            <span className="tooltipText commonPropertyVehicle__description">
              Название транспортного средства
            </span>{" "}
            {vehicleConf?.vehicle?.name}
            <div className="commonPropertyVehicle__changeProp">
              <button className="changeProp__button changeProp__button_change">
                Изменть
              </button>
              <form className="changeProp__form">
                <label className="changeProp__label">
                  <input className="changeProp__input" type="text" />
                  Название транспортного средства
                </label>{" "}
                <button className="changeProp__button changeProp__button_save">
                  Сохранить
                </button>
                <button className="changeProp__button changeProp__button_cansel">
                  Отменить
                </button>
              </form>
            </div>
          </div>
          <div className="tooltip commonPropertyVehicle__prop">
            <span className="tooltipText commonPropertyVehicle__description">
              Государственный номер
            </span>
            {vehicleConf?.vehicle?.num}
            <div className="commonPropertyVehicle__changeProp">
              <button className="changeProp__button changeProp__button_change">
                Изменть
              </button>
              <form className="changeProp__form">
                <label className="changeProp__label">
                  <input className="changeProp__input" type="text" />
                  Государственный номер
                </label>
                <button className="changeProp__button changeProp__button_save">
                  Сохранить
                </button>
                <button className="changeProp__button changeProp__button_cansel">
                  Отменить
                </button>
              </form>
            </div>
          </div>
          <div className="tooltip commonPropertyVehicle__prop">
            <span className="tooltipText commonPropertyVehicle__description">
              Тип транспортного средства
            </span>
            {vehicleConf?.vehicle?.type}
          </div>
          <div className="tooltip commonPropertyVehicle__prop">
            <span className="tooltipText commonPropertyVehicle__description">
              Произвольное описание траспортного средства
            </span>
            {vehicleConf?.vehicle?.description}
            <div className="commonPropertyVehicle__changeProp">
              <button className="changeProp__button changeProp__button_change">
                Изменть
              </button>
              <form className="changeProp__form">
                <label className="changeProp__label">
                  <input className="changeProp__input" type="text" />
                  Произвольное описание траспортного средства
                </label>
                <button className="changeProp__button changeProp__button_save">
                  Сохранить
                </button>
                <button className="changeProp__button changeProp__button_cansel">
                  Отменить
                </button>
              </form>
            </div>
          </div>
          <div className="gaParams gaParams__load vehicle__gaParams">
            <h3 className="gaParams__title">
              Параметры сервиса "Нагрузка на ось
            </h3>
            <div className="tooltip gaParams__prop">
              {" "}
              <span className="tooltipText gaParams__description">
                Максимальная грузоподъемность (кг)
              </span>
              {"{"}
              vehicle_conf.vehicleConfig.gaParams[0].gaParamsJson.maxCargoWeight
              {"}"}{" "}
            </div>
            <div className="tooltip gaParams__prop">
              {" "}
              <span className="tooltipText gaParams__description">
                Вес груза в груженом ТС в момент тарировки&gt;
              </span>
              {"{"}
              vehicle_conf.vehicleConfig.gaParams[0].gaParamsJson.cargoWeightCalibrated
              {"}"}{" "}
            </div>
            <div className="logs gaParams__logs">
              <h4 className="logs__title">Лог сервиса "Нагрузка на ось"</h4>
              <div className="tooltip logs__prop">
                {" "}
                <span className="tooltipText logs__description">
                  Дата и время фиксации данных:
                </span>{" "}
                {"{"}report_load.dataTime{"}"}{" "}
              </div>
              <div className="tooltip logs__prop">
                {" "}
                <span className="tooltipText logs__description">
                  Временаая метка:{" "}
                </span>{" "}
                {"{"}report_load.timestamp{"}"}{" "}
              </div>
              <div className="tooltip logs__prop">
                {" "}
                <span className="tooltipText logs__description">
                  Координаты локации фиксации данных: широта
                </span>{" "}
                {"{"}report_load.location.latitude{"}"}{" "}
              </div>
              <div className="tooltip logs__prop">
                {" "}
                <span className="tooltipText logs__description">
                  Координаты локации фиксации данных: долгота
                </span>{" "}
                {"{"}report_load.location.longitude{"}"}{" "}
              </div>
              <div className="tooltip logs__prop">
                {" "}
                <span className="tooltipText logs__description">
                  Погода в точке фиксации данных: температура
                </span>{" "}
                {"{"}report_load.weathe.temperature{"}"}
              </div>
              <div className="tooltip logs__prop">
                {" "}
                <span className="tooltipText logs__description">
                  Погода в точке фиксации данных: давление на уровне моря
                </span>
                {"{"}report_load.weathe.pressureSeaLevel{"}"}{" "}
              </div>
              <div className="tooltip logs__prop">
                {" "}
                <span className="tooltipText logs__description">
                  Погода в точке фиксации данных: давление
                </span>{" "}
                {"{"}report_load.weathe.pressureGroundLevel{"}"}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
