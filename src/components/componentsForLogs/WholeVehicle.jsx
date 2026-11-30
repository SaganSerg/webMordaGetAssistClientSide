import getContent from "./../../utils/getContent.js";
import getVehicleName from "./../../utils/getVehicleName.js";
function getWheels({ axleId, vehicleConf, logs, service }) {
  return vehicleConf.wheels.map((elem, i) => {
    let wheelPosition = "wheel_front_left";
    switch (elem.position) {
      case "LEFT_FRONT":
        wheelPosition = "wheel_front_left";
        break;
      case "RIGHT_FRONT":
        wheelPosition = "wheel_front_right";
        break;
      case "RIGHT_REAR":
        wheelPosition = "wheel_rear_right";
        break;
      case "LEFT_REAR":
        wheelPosition = "wheel_rear_left";
        break;

      default:
        wheelPosition = "wheel_front_left";
        break;
    }
    return elem.axleId === axleId ? (
      <div className={`wheel ${wheelPosition} axle__wheel`} key={i}>
        <div className="wheel__commonProperty commonPropertyWheel">
          <h2 className="commonPropertyWheel__title titleWheel">Колесо</h2>
          <div className="tooltip commonPropertyWheel__prop">
            <span className="tooltipText commonPropertyWheel__description">
              Уникальный идентификатор колеса
            </span>
            {elem.id}
          </div>
          {service === "GETpressure" ? (
            <>
              <div className="tooltip commonPropertyWheel__prop">
                <span className="tooltipText commonPropertyWheel__description">
                  Статус давления
                </span>
                {
                  logs.wheels.wheels.find(
                    (ele) =>
                      ele.sensor.mac ===
                      vehicleConf.wheels.find((el) => el.id === elem.id).tpmId,
                  ).statusPressure
                }
              </div>
              <div className="tooltip commonPropertyWheel__prop">
                <span className="tooltipText commonPropertyWheel__description">
                  Статус температуры
                </span>
                {
                  logs.wheels.wheels.find(
                    (ele) =>
                      ele.sensor.mac ===
                      vehicleConf.wheels.find((el) => el.id === elem.id).tpmId,
                  ).statusTemperature
                }
              </div>
            </>
          ) : null}
        </div>
        {service === "GETpressure" ? (
          <div className="sensor sensor_tp">
            <div className="sensor__commonProperty">
              <h2 className="commonPropertySensor__title titleSensor">
                Датчик "Давление в шинах"
              </h2>
              <div className="tooltip commonPropertySensor__prop">
                <span className="tooltipText commonPropertySensor__description">
                  Идентификатор датчика
                </span>
                {vehicleConf.sensors.find((e) => e.mac === elem.tpmId).idSensor}
              </div>
              <div className="tooltip commonPropertySensor__prop">
                <span className="tooltipText commonPropertySensor__description">
                  Уникальный Bluetooth-адрес
                </span>
                {vehicleConf.sensors.find((e) => e.mac === elem.tpmId).mac}
              </div>
              <div className="tooltip commonPropertySensor__prop">
                <span className="tooltipText commonPropertySensor__description">
                  Имя датчика
                </span>
                {vehicleConf.sensors.find((e) => e.mac === elem.tpmId).name}
              </div>
              <div className="tooltip commonPropertySensor__prop">
                <span className="tooltipText commonPropertySensor__description">
                  Роль (MASTER или SLAVE)
                </span>
                {vehicleConf.sensors.find((e) => e.mac === elem.tpmId).role}
              </div>
              <div className="tooltip commonPropertySensor__prop">
                <span className="tooltipText commonPropertySensor__description">
                  Давление
                </span>
                {
                  logs.wheels.wheels.find(
                    (ele) =>
                      ele.sensor.mac ===
                      vehicleConf.wheels.find((el) => el.id === elem.id).tpmId,
                  ).sensor.pressure
                }
              </div>
              <div className="tooltip commonPropertySensor__prop">
                <span className="tooltipText commonPropertySensor__description">
                  Заряд батареи
                </span>
                {
                  logs.wheels.wheels.find(
                    (ele) =>
                      ele.sensor.mac ===
                      vehicleConf.wheels.find((el) => el.id === elem.id).tpmId,
                  ).sensor.battery
                }
              </div>
              <div className="tooltip commonPropertySensor__prop">
                <span className="tooltipText commonPropertySensor__description">
                  Температура
                </span>
                {
                  logs.wheels.wheels.find(
                    (ele) =>
                      ele.sensor.mac ===
                      vehicleConf.wheels.find((el) => el.id === elem.id).tpmId,
                  ).sensor.temperature
                }
              </div>
              <div className="tooltip commonPropertySensor__prop">
                <span className="tooltipText commonPropertySensor__description">
                  rssi
                </span>
                {
                  logs.wheels.wheels.find(
                    (ele) =>
                      ele.sensor.mac ===
                      vehicleConf.wheels.find((el) => el.id === elem.id).tpmId,
                  ).sensor.rssi
                }
              </div>
              <div className="tooltip commonPropertySensor__prop">
                <span className="tooltipText commonPropertySensor__description">
                  Статус
                </span>
                {
                  logs.wheels.wheels.find(
                    (ele) =>
                      ele.sensor.mac ===
                      vehicleConf.wheels.find((el) => el.id === elem.id).tpmId,
                  ).sensor.status
                }
              </div>
            </div>
          </div>
        ) : null}
      </div>
    ) : null;
  });
  // return (
  //   <div className="wheel wheel_front_left axle__wheel">
  //     <div className="wheel__commonProperty commonPropertyWheel">
  //       <h2 className="commonPropertyWheel__title titleWheel">Колесо</h2>
  //       <div className="tooltip commonPropertyWheel__prop">
  //         <span className="tooltipText commonPropertyWheel__description">
  //           Уникальный идентификатор колеса
  //         </span>
  //         {id}
  //       </div>
  //     </div>
  //     <div className="sensor sensor_tp">
  //       <div className="sensor__commonProperty">
  //         <h2 className="commonPropertySensor__title titleSensor">
  //           Датчик "Давление в шинах"
  //         </h2>
  //         <div className="tooltip commonPropertySensor__prop">
  //           {" "}
  //           <span className="tooltipText commonPropertySensor__description">
  //             Идентификатор датчика
  //           </span>
  //           {"{"}idSensor{"}"}{" "}
  //         </div>
  //         <div className="tooltip commonPropertySensor__prop">
  //           {" "}
  //           <span className="tooltipText commonPropertySensor__description">
  //             Уникальный Bluetooth-адрес
  //           </span>{" "}
  //           {"{"}mac{"}"}{" "}
  //         </div>
  //         <div className="tooltip commonPropertySensor__prop">
  //           {" "}
  //           <span className="tooltipText commonPropertySensor__description">
  //             Имя датчика
  //           </span>
  //           {"{"}name{"}"}
  //         </div>
  //         <div className="tooltip commonPropertySensor__prop">
  //           {" "}
  //           <span className="tooltipText commonPropertySensor__description">
  //             Роль (MASTER или SLAVE)
  //           </span>
  //           {"{"}role{"}"}{" "}
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // );
}
function getAxles({ circuitId, vehicleConf, logs = null, service }) {
  return vehicleConf.axles.map((elem, i) => {
    if (elem.circuitId === circuitId)
      return (
        <div className="axle circuit__axle" key={i}>
          <div className="axle__commonProperty commonPropertyAxle">
            <h2 className="commonPropertyAxle__title commonPropertyAxle">
              Ось
            </h2>
            <div className="tooltip commonPropertyAxle__prop">
              <span className="tooltipText  commonPropertyAxle__description">
                Уникальный идентификатор оси
              </span>
              {elem.id}
            </div>
            <div className="tooltip commonPropertyAxle__prop">
              <span className="tooltipText  commonPropertyAxle__description">
                Номер оси
              </span>
              {elem.num}
            </div>
            <div className="tooltip commonPropertyAxle__prop">
              <span className="tooltipText  commonPropertyAxle__description">
                Признак «ленивой» оси (подъемная/неактивная)
              </span>
              {elem.isLazy ? "Ленивая" : "Неленивая"}
            </div>
            <div className="gaParams gaParams__load axle__gaParams">
              <h3 className="gaParams__title">
                Параметры сервиса "Нагрузка на ось
              </h3>
              <div className="tooltip gaParams__prop">
                <span className="tooltipText gaParams__description">
                  Вес оси(кг) при пустом TC
                </span>
                {
                  vehicleConf?.gaParams.find((e) => e.type === "GET_LOAD_PARAM")
                    .gaParamsJson.axleParams[elem.id].empty
                }
              </div>
              <div className="tooltip gaParams__prop">
                <span className="tooltipText gaParams__description">
                  Вес оси(кг) при нагруженном TC
                </span>
                {
                  vehicleConf?.gaParams.find((e) => e.type === "GET_LOAD_PARAM")
                    .gaParamsJson.axleParams[elem.id].loaded
                }
              </div>
              {service === "GETaxle" ? (
                <div className="logs gaParams__logs">
                  <h4 className="logs__title">Лог сервиса "Нагрузка на ось"</h4>
                  <div className="tooltip logs__prop">
                    <span className="tooltipText logs__description">
                      Вес (кг):
                    </span>
                    {logs.axles.axles.find((e) => elem.num === e.num).weight}
                  </div>
                  <div className="tooltip logs__prop">
                    <span className="tooltipText logs__description">
                      Груз (кг):
                    </span>
                    {logs.axles.axles.find((e) => elem.num === e.num).cargo}
                  </div>
                  <div className="tooltip logs__prop">
                    <span className="tooltipText logs__description">
                      Процент загрузки:
                    </span>
                    {logs.axles.axles.find((e) => elem.num === e.num).percent}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
          {getWheels({ vehicleConf, logs, service, axleId: elem.id })}

          {/* <div className="wheel wheel_front_left axle__wheel">
            <div className="wheel__commonProperty commonPropertyWheel">
              <h2 className="commonPropertyWheel__title titleWheel">Колесо</h2>
              <div className="tooltip commonPropertyWheel__prop">
                {" "}
                <span className="tooltipText commonPropertyWheel__description">
                  Уникальный идентификатор колеса
                </span>{" "}
                {"{"}id{"}"}{" "}
              </div>
            </div>
            <div className="sensor sensor_tp">
              <div className="sensor__commonProperty">
                <h2 className="commonPropertySensor__title titleSensor">
                  Датчик "Давление в шинах"
                </h2>
                <div className="tooltip commonPropertySensor__prop">
                  {" "}
                  <span className="tooltipText commonPropertySensor__description">
                    Идентификатор датчика
                  </span>
                  {"{"}idSensor{"}"}{" "}
                </div>
                <div className="tooltip commonPropertySensor__prop">
                  {" "}
                  <span className="tooltipText commonPropertySensor__description">
                    Уникальный Bluetooth-адрес
                  </span>{" "}
                  {"{"}mac{"}"}{" "}
                </div>
                <div className="tooltip commonPropertySensor__prop">
                  {" "}
                  <span className="tooltipText commonPropertySensor__description">
                    Имя датчика
                  </span>
                  {"{"}name{"}"}
                </div>
                <div className="tooltip commonPropertySensor__prop">
                  {" "}
                  <span className="tooltipText commonPropertySensor__description">
                    Роль (MASTER или SLAVE)
                  </span>
                  {"{"}role{"}"}{" "}
                </div>
              </div>
            </div>
          </div>
          <div className="wheel wheel_front_right axle__wheel">
            <div className="wheel__commonProperty commonPropertyWheel">
              <h2 className="commonPropertyWheel__title titleWheel">Колесо</h2>
              <div className="tooltip commonPropertyWheel__prop">
                {" "}
                <span className="tooltipText commonPropertyWheel__description">
                  Уникальный идентификатор колеса
                </span>{" "}
                {"{"}id{"}"}{" "}
              </div>
            </div>
            <div className="sensor sensor_tp">
              <div className="sensor__commonProperty">
                <h2 className="commonPropertySensor__title titleSensor">
                  Датчик "Давление в шинах"
                </h2>
                <div className="tooltip commonPropertySensor__prop">
                  {" "}
                  <span className="tooltipText commonPropertySensor__description">
                    Идентификатор датчика
                  </span>
                  {"{"}idSensor{"}"}{" "}
                </div>
                <div className="tooltip commonPropertySensor__prop">
                  {" "}
                  <span className="tooltipText commonPropertySensor__description">
                    Уникальный Bluetooth-адрес
                  </span>{" "}
                  {"{"}mac{"}"}{" "}
                </div>
                <div className="tooltip commonPropertySensor__prop">
                  {" "}
                  <span className="tooltipText commonPropertySensor__description">
                    Имя датчика
                  </span>
                  {"{"}name{"}"}
                </div>
                <div className="tooltip commonPropertySensor__prop">
                  {" "}
                  <span className="tooltipText commonPropertySensor__description">
                    Роль (MASTER или SLAVE)
                  </span>
                  {"{"}role{"}"}{" "}
                </div>
              </div>
            </div>
          </div>
          <div className="wheel wheel_rear_left axle__wheel">
            <div className="wheel__commonProperty commonPropertyWheel">
              <h2 className="commonPropertyWheel__title titleWheel">Колесо</h2>
              <div className="tooltip commonPropertyWheel__prop">
                {" "}
                <span className="tooltipText commonPropertyWheel__description">
                  Уникальный идентификатор колеса
                </span>{" "}
                {"{"}id{"}"}{" "}
              </div>
            </div>
            <div className="sensor sensor_tp">
              <div className="sensor__commonProperty">
                <h2 className="commonPropertySensor__title titleSensor">
                  Датчик "Давление в шинах"
                </h2>
                <div className="tooltip commonPropertySensor__prop">
                  {" "}
                  <span className="tooltipText commonPropertySensor__description">
                    Идентификатор датчика
                  </span>
                  {"{"}idSensor{"}"}{" "}
                </div>
                <div className="tooltip commonPropertySensor__prop">
                  {" "}
                  <span className="tooltipText commonPropertySensor__description">
                    Уникальный Bluetooth-адрес
                  </span>{" "}
                  {"{"}mac{"}"}{" "}
                </div>
                <div className="tooltip commonPropertySensor__prop">
                  {" "}
                  <span className="tooltipText commonPropertySensor__description">
                    Имя датчика
                  </span>
                  {"{"}name{"}"}
                </div>
                <div className="tooltip commonPropertySensor__prop">
                  {" "}
                  <span className="tooltipText commonPropertySensor__description">
                    Роль (MASTER или SLAVE)
                  </span>
                  {"{"}role{"}"}{" "}
                </div>
              </div>
            </div>
          </div>
          <div className="wheel wheel_rear_right axle__wheel">
            <div className="wheel__commonProperty commonPropertyWheel">
              <h2 className="commonPropertyWheel__title titleWheel">Колесо</h2>
              <div className="tooltip commonPropertyWheel__prop">
                {" "}
                <span className="tooltipText commonPropertyWheel__description">
                  Уникальный идентификатор колеса
                </span>{" "}
                {"{"}id{"}"}{" "}
              </div>
            </div>
            <div className="sensor sensor_tp">
              <div className="sensor__commonProperty">
                <h2 className="commonPropertySensor__title titleSensor">
                  Датчик "Давление в шинах"
                </h2>
                <div className="tooltip commonPropertySensor__prop">
                  {" "}
                  <span className="tooltipText commonPropertySensor__description">
                    Идентификатор датчика
                  </span>
                  {"{"}idSensor{"}"}{" "}
                </div>
                <div className="tooltip commonPropertySensor__prop">
                  {" "}
                  <span className="tooltipText commonPropertySensor__description">
                    Уникальный Bluetooth-адрес
                  </span>{" "}
                  {"{"}mac{"}"}{" "}
                </div>
                <div className="tooltip commonPropertySensor__prop">
                  {" "}
                  <span className="tooltipText commonPropertySensor__description">
                    Имя датчика
                  </span>
                  {"{"}name{"}"}
                </div>
                <div className="tooltip commonPropertySensor__prop">
                  {" "}
                  <span className="tooltipText commonPropertySensor__description">
                    Роль (MASTER или SLAVE)
                  </span>
                  {"{"}role{"}"}{" "}
                </div>
              </div>
            </div>
          </div> */}
        </div>
      );
  });
}

function getALSsensors(circuitId, vehicleConf) {
  if (vehicleConf?.airSprings?.length) {
    return vehicleConf?.airSprings.map((element) => {
      const sensor = vehicleConf?.sensors.find(
        (elem) =>
          elem.mac === element.sensorId && element.circuitId === circuitId,
      );
      if (sensor) {
        return (
          <div
            className={
              "sensor sensor_al " +
              (element?.position === "LEFT"
                ? "sensor_left"
                : element?.position === "RIGHT"
                  ? "sensor_right"
                  : null)
            }
          >
            <div className="sensor__commonProperty">
              <h2 className="commonPropertySensor__title titleSensor">
                Датчик "Нагрузка на ось"
              </h2>
              <div className="tooltip commonPropertySensor__prop">
                <span className="tooltipText commonPropertySensor__description">
                  Идентификатор датчика
                </span>
                {sensor.idSensor}
              </div>
              <div className="tooltip commonPropertySensor__prop">
                <span className="tooltipText commonPropertySensor__description">
                  MAC-адрес датчика ALS
                </span>{" "}
                {sensor.mac}
              </div>
              <div className="tooltip commonPropertySensor__prop">
                <span className="tooltipText">Имя датчика</span>
                {sensor.name}
              </div>
              <div className="tooltip commonPropertySensor__prop">
                <span className="tooltipText commonPropertySensor__description">
                  Роль (MASTER или SLAVE)
                </span>
                {sensor.role}
              </div>
            </div>
          </div>
        );
      }
      return "";
    });
  }
  return vehicleConf.sensors.map((sensor, i) => {
    if (
      sensor.deviceType === "AL_SENSOR" &&
      vehicleConf?.circuits.find((e) => sensor.mac === e.alsId)
    ) {
      return (
        <div className={"sensor sensor_al sensor_left"} key={i}>
          <div className="sensor__commonProperty">
            <h2 className="commonPropertySensor__title titleSensor">
              Датчик "Нагрузка на ось"
            </h2>
            <div className="tooltip commonPropertySensor__prop">
              <span className="tooltipText commonPropertySensor__description">
                Идентификатор датчика
              </span>
              {sensor.idSensor}
            </div>
            <div className="tooltip commonPropertySensor__prop">
              <span className="tooltipText commonPropertySensor__description">
                MAC-адрес датчика ALS
              </span>{" "}
              {sensor.mac}
            </div>
            <div className="tooltip commonPropertySensor__prop">
              <span className="tooltipText">Имя датчика</span>
              {sensor.name}
            </div>
            <div className="tooltip commonPropertySensor__prop">
              <span className="tooltipText commonPropertySensor__description">
                Роль (MASTER или SLAVE)
              </span>
              {sensor.role}
            </div>
          </div>
        </div>
      );
    }
    return "";
  });
}

export default function WholeVehicle({
  vehicleConf = null,
  logs = null,
  service,
}) {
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
          {service === "GETaxle" ? (
            <div className="gaParams gaParams__load vehicle__gaParams">
              <h3 className="gaParams__title">
                Параметры сервиса "Нагрузка на ось
              </h3>
              <div className="tooltip gaParams__prop">
                <span className="tooltipText gaParams__description">
                  Максимальная грузоподъемность (кг)
                </span>

                {vehicleConf.gaParams.map((elem, i) => {
                  if (elem.type == "GET_LOAD_PARAM")
                    return elem.gaParamsJson.maxCargoWeight;
                  return "";
                })}
              </div>
              <div className="tooltip gaParams__prop">
                <span className="tooltipText gaParams__description">
                  Вес груза в груженом ТС в момент тарировки&gt;
                </span>
                {vehicleConf.gaParams.map((elem, i) => {
                  if (elem.type == "GET_LOAD_PARAM")
                    return elem.gaParamsJson.cargoWeightCalibrated;
                  return "";
                })}
              </div>
            </div>
          ) : service == "GETpressure" ? (
            <div className="gaParams gaParams__pressure vehicle__gaParams">
              <h3 className="gaParams__title">
                Параметры сервиса "Давление в шинах"
              </h3>
              <div className="tooltip gaParams__prop">
                <span className="tooltipText gaParams__description">
                  Рабочий диапазон давления: min
                </span>{" "}
                {vehicleConf.gaParams.map((elem, i) => {
                  if (elem.type == "GET_PRESSURE_PARAM")
                    return elem.gaParamsJson.baseParam.workRange.pressure.min;
                  return "";
                })}
              </div>
              <div className="tooltip gaParams__prop">
                <span className="tooltipText gaParams__description">
                  Рабочий диапазон давления: max{" "}
                </span>
                {vehicleConf.gaParams.map((elem, i) => {
                  if (elem.type == "GET_PRESSURE_PARAM")
                    return elem.gaParamsJson.baseParam.workRange.pressure.max;
                  return "";
                })}
              </div>
              <div className="tooltip gaParams__prop">
                <span className="tooltipText gaParams__description">
                  Рабочий диапазон температуры: min
                </span>
                {vehicleConf.gaParams.map((elem, i) => {
                  if (elem.type == "GET_PRESSURE_PARAM")
                    return elem.gaParamsJson.baseParam.workRange.temperature
                      .min;
                  return "";
                })}
              </div>
              <div className="tooltip gaParams__prop">
                <span className="tooltipText gaParams__description">
                  Рабочий диапазон тепмпературы: max
                </span>
                {vehicleConf.gaParams.map((elem, i) => {
                  if (elem.type == "GET_PRESSURE_PARAM")
                    return elem.gaParamsJson.baseParam.workRange.temperature
                      .max;
                  return "";
                })}
              </div>
              <div className="tooltip gaParams__prop">
                <span className="tooltipText gaParams__description">
                  Критический порог давления: превышение (аварийная
                  сигнализация)
                </span>
                {vehicleConf.gaParams.map((elem, i) => {
                  if (elem.type == "GET_PRESSURE_PARAM")
                    return elem.gaParamsJson.baseParam.critically.pressure;
                  return "";
                })}
              </div>
              <div className="tooltip gaParams__prop">
                <span className="tooltipText gaParams__description">
                  Критический порог тепмпературы: превышение (аварийная
                  сигнализация)
                </span>
                {vehicleConf.gaParams.map((elem, i) => {
                  if (elem.type == "GET_PRESSURE_PARAM")
                    return elem.gaParamsJson.baseParam.critically.temperature;
                  return "";
                })}
              </div>
              <div className="tooltip gaParams__prop">
                <span className="tooltipText gaParams__description">
                  Незначительное отклонение давления: превышение
                  (предупреждение)
                </span>
                {vehicleConf.gaParams.map((elem, i) => {
                  if (elem.type == "GET_PRESSURE_PARAM")
                    return elem.gaParamsJson.baseParam.insignificantly.pressure;
                  return "";
                })}
              </div>
              <div className="tooltip gaParams__prop">
                <span className="tooltipText gaParams__description">
                  Незначительное отклонение тепмпературы: превышение
                  (предупреждение)
                </span>
                {vehicleConf.gaParams.map((elem, i) => {
                  if (elem.type == "GET_PRESSURE_PARAM")
                    return elem.gaParamsJson.baseParam.insignificantly
                      .temperature;
                  return "";
                })}
              </div>
            </div>
          ) : null}
          {/* <div className="gaParams gaParams__relay">
            <h3 className="gaParams__title">
              При использовании ретрансляторов
            </h3>
            <div className="tooltip gaParams__prop">
              <span className="tooltipText gaParams__description">
                Список MAC-адресов датчиков, которые ретранслятор должен
                собирать
              </span>
              <ul className="gaParams__ul">
                <li className="gaParams__li">FF:FF:FE:F9:10:AA</li>
                <li className="gaParams__li">FF:FF:FE:F9:10:AA</li>
                <li className="gaParams__li">FF:FF:FE:F9:10:AA</li>
                <li className="gaParams__li">FF:FF:FE:F9:10:AA</li>
                <li className="gaParams__li">FF:FF:FE:F9:10:AA</li>
                <li className="gaParams__li">FF:FF:FE:F9:10:AA</li>
              </ul>
            </div>
          </div> */}
        </div>
        {vehicleConf.circuits.map((elem, i) => {
          const circuitList = [
            { name: "Уникальный идентификатор контура", value: elem.id },
            { name: "Номер контура", value: elem.num },
            {
              name: "Тип подвески",
              value:
                elem.suspension === "SPRING"
                  ? "Рессорная"
                  : elem.suspension === "AIR"
                    ? "Пневмотическая"
                    : null,
            },
          ];
          const loadParams = vehicleConf.gaParams.find(
            (e) => e.type === "GET_LOAD_PARAM",
          );
          return (
            <div className="circuit vehicle__circuit" key={i}>
              <div className="circuit__commonProperty commonPropertyCircuit">
                <h2 className="commonPropertyCircuit__title titleCircuit">
                  Контур
                </h2>
                {circuitList.map((e, i) => {
                  return (
                    <div
                      className="tooltip commonPropertyCircuit__prop"
                      key={i}
                    >
                      <span className="tooltipText commonPropertyCircuit__description">
                        {e.name}
                      </span>
                      {e.value}
                    </div>
                  );
                })}
                <div className="gaParams__load gaParams circuit__gaParams">
                  <h3 className="gaParams__title">
                    Для сервиса "Нагрузка на ось
                  </h3>
                  <div className="tooltip gaParams__prop">
                    <span className="tooltipText gaParams__description">
                      Давление (кПа) в контуре при пустом TC
                    </span>
                    {loadParams.gaParamsJson.circuitParams[elem.id].empty}
                  </div>
                  <div className="tooltip gaParams__prop">
                    <span className="tooltipText gaParams__description">
                      Давление (кПа) в контуре при нагруженном TC
                    </span>
                    {loadParams.gaParamsJson.circuitParams[elem.id].loaded}
                  </div>
                  {/* <div className="logs gaParams__logs">
                    <h4 className="logs__title">
                      Лог для сервиса "Нагрузка на ось"
                    </h4>
                    <div className="tooltip logs__prop">
                      <span className="tooltipText logs__description">
                        Давление:
                      </span>someValue
                    </div>
                     <div className="tooltip logs__prop">
                      <span className="tooltipText logs__description">
                        Давление:
                      </span>someValue
                    </div>
                     <div className="tooltip logs__prop">
                      <span className="tooltipText logs__description">
                        Давление:
                      </span>someValue
                    </div>
                  </div> */}
                </div>
              </div>
              {service === "GETaxle"
                ? getALSsensors(elem.id, vehicleConf)
                : null}
              {getAxles({
                circuitId: elem.id,
                vehicleConf,
                logs,
                service,
              })}
              {/* <div className="axle circuit__axle">
                <div className="axle__commonProperty commonPropertyAxle">
                  <h2 className="commonPropertyAxle__title commonPropertyAxle">
                    Ось
                  </h2>
                  <div className="tooltip commonPropertyAxle__prop">
                    {" "}
                    <span className="tooltipText  commonPropertyAxle__description">
                      Уникальный идентификатор оси
                    </span>
                    {"{"}id{"}"}{" "}
                  </div>
                  <div className="tooltip commonPropertyAxle__prop">
                    {" "}
                    <span className="tooltipText  commonPropertyAxle__description">
                      Номер оси
                    </span>{" "}
                    {"{"}num{"}"}
                  </div>
                  <div className="tooltip commonPropertyAxle__prop">
                    {" "}
                    <span className="tooltipText  commonPropertyAxle__description">
                      Признак «ленивой» оси (подъемная/неактивная)
                    </span>{" "}
                    {"{"}isLazy{"}"}{" "}
                  </div>
                  <div className="gaParams gaParams__load axle__gaParams">
                    <h3 className="gaParams__title">
                      Параметры сервиса "Нагрузка на ось
                    </h3>
                    <div className="tooltip gaParams__prop">
                      {" "}
                      <span className="tooltipText gaParams__description">
                        Вес оси(кг) при пустом TC{" "}
                      </span>
                      {"{"}axleParams.empty{"}"}{" "}
                    </div>
                    <div className="tooltip gaParams__prop">
                      {" "}
                      <span className="tooltipText gaParams__description">
                        Вес оси(кг) при нагруженном TC
                      </span>{" "}
                      {"{"}axleParams.loaded{"}"}{" "}
                    </div>
                    <div className="logs gaParams__logs">
                      <h4 className="logs__title">
                        Лог сервиса "Нагрузка на ось"
                      </h4>
                      <div className="tooltip logs__prop">
                        {" "}
                        <span className="tooltipText logs__description">
                          Вес (кг):
                        </span>{" "}
                        {"{"}axles[x].weight{"}"}{" "}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="wheel wheel_front_left axle__wheel">
                  <div className="wheel__commonProperty commonPropertyWheel">
                    <h2 className="commonPropertyWheel__title titleWheel">
                      Колесо
                    </h2>
                    <div className="tooltip commonPropertyWheel__prop">
                      {" "}
                      <span className="tooltipText commonPropertyWheel__description">
                        Уникальный идентификатор колеса
                      </span>{" "}
                      {"{"}id{"}"}{" "}
                    </div>
                  </div>
                  <div className="sensor sensor_tp">
                    <div className="sensor__commonProperty">
                      <h2 className="commonPropertySensor__title titleSensor">
                        Датчик "Давление в шинах"
                      </h2>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Идентификатор датчика
                        </span>
                        {"{"}idSensor{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Уникальный Bluetooth-адрес
                        </span>{" "}
                        {"{"}mac{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Имя датчика
                        </span>
                        {"{"}name{"}"}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>
                        {"{"}role{"}"}{" "}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="wheel wheel_front_right axle__wheel">
                  <div className="wheel__commonProperty commonPropertyWheel">
                    <h2 className="commonPropertyWheel__title titleWheel">
                      Колесо
                    </h2>
                    <div className="tooltip commonPropertyWheel__prop">
                      {" "}
                      <span className="tooltipText commonPropertyWheel__description">
                        Уникальный идентификатор колеса
                      </span>{" "}
                      {"{"}id{"}"}{" "}
                    </div>
                  </div>
                  <div className="sensor sensor_tp">
                    <div className="sensor__commonProperty">
                      <h2 className="commonPropertySensor__title titleSensor">
                        Датчик "Давление в шинах"
                      </h2>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Идентификатор датчика
                        </span>
                        {"{"}idSensor{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Уникальный Bluetooth-адрес
                        </span>{" "}
                        {"{"}mac{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Имя датчика
                        </span>
                        {"{"}name{"}"}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>
                        {"{"}role{"}"}{" "}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="wheel wheel_rear_left axle__wheel">
                  <div className="wheel__commonProperty commonPropertyWheel">
                    <h2 className="commonPropertyWheel__title titleWheel">
                      Колесо
                    </h2>
                    <div className="tooltip commonPropertyWheel__prop">
                      {" "}
                      <span className="tooltipText commonPropertyWheel__description">
                        Уникальный идентификатор колеса
                      </span>{" "}
                      {"{"}id{"}"}{" "}
                    </div>
                  </div>
                  <div className="sensor sensor_tp">
                    <div className="sensor__commonProperty">
                      <h2 className="commonPropertySensor__title titleSensor">
                        Датчик "Давление в шинах"
                      </h2>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Идентификатор датчика
                        </span>
                        {"{"}idSensor{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Уникальный Bluetooth-адрес
                        </span>{" "}
                        {"{"}mac{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Имя датчика
                        </span>
                        {"{"}name{"}"}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>
                        {"{"}role{"}"}{" "}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="wheel wheel_rear_right axle__wheel">
                  <div className="wheel__commonProperty commonPropertyWheel">
                    <h2 className="commonPropertyWheel__title titleWheel">
                      Колесо
                    </h2>
                    <div className="tooltip commonPropertyWheel__prop">
                      {" "}
                      <span className="tooltipText commonPropertyWheel__description">
                        Уникальный идентификатор колеса
                      </span>{" "}
                      {"{"}id{"}"}{" "}
                    </div>
                  </div>
                  <div className="sensor sensor_tp">
                    <div className="sensor__commonProperty">
                      <h2 className="commonPropertySensor__title titleSensor">
                        Датчик "Давление в шинах"
                      </h2>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Идентификатор датчика
                        </span>
                        {"{"}idSensor{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Уникальный Bluetooth-адрес
                        </span>{" "}
                        {"{"}mac{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Имя датчика
                        </span>
                        {"{"}name{"}"}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>
                        {"{"}role{"}"}{" "}
                      </div>
                    </div>
                  </div>
                </div>
              </div> */}
              {/* <div className="axle circuit__axle">
                <div className="axle__commonProperty commonPropertyAxle">
                  <h2 className="commonPropertyAxle__title commonPropertyAxle">
                    Ось
                  </h2>
                  <div className="tooltip commonPropertyAxle__prop">
                    {" "}
                    <span className="tooltipText  commonPropertyAxle__description">
                      Уникальный идентификатор оси
                    </span>
                    {"{"}id{"}"}{" "}
                  </div>
                  <div className="tooltip commonPropertyAxle__prop">
                    {" "}
                    <span className="tooltipText  commonPropertyAxle__description">
                      Номер оси
                    </span>{" "}
                    {"{"}num{"}"}
                  </div>
                  <div className="tooltip commonPropertyAxle__prop">
                    {" "}
                    <span className="tooltipText  commonPropertyAxle__description">
                      Признак «ленивой» оси (подъемная/неактивная)
                    </span>{" "}
                    {"{"}isLazy{"}"}{" "}
                  </div>
                  <div className="gaParams gaParams__load axle__gaParams">
                    <h3 className="gaParams__title">
                      Параметры сервиса "Нагрузка на ось
                    </h3>
                    <div className="tooltip gaParams__prop">
                      {" "}
                      <span className="tooltipText gaParams__description">
                        Вес оси(кг) при пустом TC{" "}
                      </span>
                      {"{"}axleParams.empty{"}"}{" "}
                    </div>
                    <div className="tooltip gaParams__prop">
                      {" "}
                      <span className="tooltipText gaParams__description">
                        Вес оси(кг) при нагруженном TC
                      </span>{" "}
                      {"{"}axleParams.loaded{"}"}{" "}
                    </div>
                    <div className="logs gaParams__logs">
                      <h4 className="logs__title">
                        Лог сервиса "Нагрузка на ось"
                      </h4>
                      <div className="tooltip logs__prop">
                        {" "}
                        <span className="tooltipText logs__description">
                          Вес (кг):
                        </span>{" "}
                        {"{"}axles[x].weight{"}"}{" "}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="wheel wheel_front_left axle__wheel">
                  <div className="wheel__commonProperty commonPropertyWheel">
                    <h2 className="commonPropertyWheel__title titleWheel">
                      Колесо
                    </h2>
                    <div className="tooltip commonPropertyWheel__prop">
                      {" "}
                      <span className="tooltipText commonPropertyWheel__description">
                        Уникальный идентификатор колеса
                      </span>{" "}
                      {"{"}id{"}"}{" "}
                    </div>
                  </div>
                  <div className="sensor sensor_tp">
                    <div className="sensor__commonProperty">
                      <h2 className="commonPropertySensor__title titleSensor">
                        Датчик "Давление в шинах"
                      </h2>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Идентификатор датчика
                        </span>
                        {"{"}idSensor{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Уникальный Bluetooth-адрес
                        </span>{" "}
                        {"{"}mac{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Имя датчика
                        </span>
                        {"{"}name{"}"}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>
                        {"{"}role{"}"}{" "}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="wheel wheel_front_right axle__wheel">
                  <div className="wheel__commonProperty commonPropertyWheel">
                    <h2 className="commonPropertyWheel__title titleWheel">
                      Колесо
                    </h2>
                    <div className="tooltip commonPropertyWheel__prop">
                      {" "}
                      <span className="tooltipText commonPropertyWheel__description">
                        Уникальный идентификатор колеса
                      </span>{" "}
                      {"{"}id{"}"}{" "}
                    </div>
                  </div>
                  <div className="sensor sensor_tp">
                    <div className="sensor__commonProperty">
                      <h2 className="commonPropertySensor__title titleSensor">
                        Датчик "Давление в шинах"
                      </h2>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Идентификатор датчика
                        </span>
                        {"{"}idSensor{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Уникальный Bluetooth-адрес
                        </span>{" "}
                        {"{"}mac{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Имя датчика
                        </span>
                        {"{"}name{"}"}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>
                        {"{"}role{"}"}{" "}
                      </div>
                    </div>
                  </div>
                </div>
              </div> */}
            </div>
          );
        })}
        {vehicleConf.spareWheel.map((el, i) => {

        return <div className="wheel wheel_spare vehicle__wheel" key={i}>
          <div className="wheel__commonProperty commonPropertyWheel">
            <h2 className="commonPropertyWheel__title titleWheel">
              Запасное колесо
            </h2>
            <div className="tooltip commonPropertyWheel__prop">
              <span className="tooltipText commonPropertyWheel__description">
                Уникальный идентификатор колеса
              </span>
              {el.id}
            </div>
          </div>
          {el.tpmId ? <div className="sensor sensor_tp">
            <div className="sensor__commonProperty">
              <h2 className="commonPropertySensor__title titleSensor">
                Датчик "Давление в шинах"
              </h2>
              <div className="tooltip commonPropertySensor__prop">
                <span className="tooltipText commonPropertySensor__description">
                  Идентификатор датчика
                </span>
                {el.tpmId}
              </div>
            </div>
          </div> : null}
        </div>
        })}

      </div>
    );
  }
}
