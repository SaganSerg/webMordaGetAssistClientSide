import { webProtocol, domen, port } from "./../../config.json";
import useContextHook from "./../../hooks/ContextHook";
import { useNavigate, useParams } from "react-router";
import { useState, useEffect, useRef } from "react";
import storage from "./../../utils/storage.js";
import getContent from "./../../utils/getContent.js";
import formatClientDate from "./../../utils/formatClientDate.js";
import Spinner from "./Spinner";
import Error from "./Error";
import ServiceList from "./../componentsForLogs/ServiceList";
import TimePointList from "./../componentsForLogs/TimePointList";
import WholeVehicle from "./../componentsForLogs/WholeVehicle";

const LogsWithData = ({ data }) => {
  // const logs = JSON.parse(data.logs)
  // return (
  // <div>
  //   <h1>Logs</h1>
  //   <div>{logs['first']}</div>
  //   <div>{logs['second']}</div>
  // </div>
  //   )
  // const vehicleName = (type) => {
  //   const nameList = {
  //     SEMI_TRAILER: { name: "полуприцеп", contentCode: 39 },
  //     TRUCK: { name: "тягач", contentCode: 40 },
  //   };
  //   return nameList[type].contentCode;
  // };
  const config = {
    trailers: [
      {
        airSprings: [
          {
            circuitId: "ed637b18-93cc-425b-956e-249603d9412a",
            id: "82f48582-2467-4e2a-acf5-15b8c97221cc",
            position: "LEFT",
            sensorId: "FF:FF:FE:67:11:AA",
          },
          {
            circuitId: "ed637b18-93cc-425b-956e-249603d9412a",
            id: "aaeff8e5-c508-45ea-9623-1879042c4bc2",
            position: "RIGHT",
            sensorId: "FF:FF:FD:63:11:AA",
          },
        ],
        axles: [
          {
            circuitId: "ed637b18-93cc-425b-956e-249603d9412a",
            id: "15c38d7b-0231-43dc-b0cf-f2d96f306a25",
            isLazy: false,
            num: 1,
          },
          {
            circuitId: "ed637b18-93cc-425b-956e-249603d9412a",
            id: "f94b6eb8-6ad2-43aa-a9c5-a7c98224a65e",
            isLazy: false,
            num: 2,
          },
          {
            circuitId: "ed637b18-93cc-425b-956e-249603d9412a",
            id: "b4980551-2e4b-41a7-9dd2-99c0ab7119f8",
            isLazy: false,
            num: 3,
          },
        ],
        circuits: [
          {
            alsId: "",
            id: "ed637b18-93cc-425b-956e-249603d9412a",
            num: 1,
            suspension: "AIR",
            vehicleId: "24879a87-44e3-464e-8da9-56449f72b09f",
          },
        ],
        gaParams: [
          {
            id: "2f697bb8-d379-4890-97cd-618d04e6fbc5",
            vehicleId: "24879a87-44e3-464e-8da9-56449f72b09f",
            type: "GET_PRESSURE_PARAM",
            gaParamsJson: {
              baseParam: {
                critically: {
                  pressure: 500,
                  temperature: 20,
                },
                insignificantly: {
                  pressure: 50,
                  temperature: 2,
                },
                workRange: {
                  pressure: {
                    max: 9,
                    min: 7,
                  },
                  temperature: {
                    max: 40,
                    min: -20,
                  },
                },
              },
              id: "2f697bb8-d379-4890-97cd-618d04e6fbc5",
            },
          },
          {
            id: "347151c5-3d21-436a-8fba-fb93550eaa55",
            vehicleId: "24879a87-44e3-464e-8da9-56449f72b09f",
            type: "GET_LOAD_PARAM",
            gaParamsJson: {
              axleParams: {
                "15c38d7b-0231-43dc-b0cf-f2d96f306a25": {
                  empty: 2000,
                  loaded: 6000,
                },
                "f94b6eb8-6ad2-43aa-a9c5-a7c98224a65e": {
                  empty: 2000,
                  loaded: 6000,
                },
                "b4980551-2e4b-41a7-9dd2-99c0ab7119f8": {
                  empty: 2000,
                  loaded: 6000,
                },
              },
              cargoWeightCalibrated: 0,
              circuitParams: {
                "ed637b18-93cc-425b-956e-249603d9412a": {
                  empty: 3259,
                  loaded: 6057,
                },
              },
              loadShiftFactor: 0,
              maxCargoWeight: 0,
              id: "347151c5-3d21-436a-8fba-fb93550eaa55",
            },
          },
        ],
        sensors: [
          {
            deviceType: "TP_SENSOR",
            idSensor: "594",
            mac: "FF:FF:FD:52:10:AA",
            name: "TPS_594",
            role: "SLAVE",
            vehicleId: "24879a87-44e3-464e-8da9-56449f72b09f",
          },
          {
            deviceType: "TP_SENSOR",
            idSensor: "595",
            mac: "FF:FF:FD:53:10:AA",
            name: "TPS_595",
            role: "SLAVE",
            vehicleId: "24879a87-44e3-464e-8da9-56449f72b09f",
          },
          {
            deviceType: "TP_SENSOR",
            idSensor: "596",
            mac: "FF:FF:FD:54:10:AA",
            name: "TPS_596",
            role: "SLAVE",
            vehicleId: "24879a87-44e3-464e-8da9-56449f72b09f",
          },
          {
            deviceType: "TP_SENSOR",
            idSensor: "575",
            mac: "FF:FF:FD:3F:10:AA",
            name: "TPS_575",
            role: "SLAVE",
            vehicleId: "24879a87-44e3-464e-8da9-56449f72b09f",
          },
          {
            deviceType: "TP_SENSOR",
            idSensor: "526",
            mac: "FF:FF:FD:0E:10:AA",
            name: "TPS_526",
            role: "SLAVE",
            vehicleId: "24879a87-44e3-464e-8da9-56449f72b09f",
          },
          {
            deviceType: "TP_SENSOR",
            idSensor: "597",
            mac: "FF:FF:FD:55:10:AA",
            name: "TPS_597",
            role: "SLAVE",
            vehicleId: "24879a87-44e3-464e-8da9-56449f72b09f",
          },
          {
            deviceType: "AL_SENSOR",
            idSensor: "611",
            mac: "FF:FF:FD:63:11:AA",
            name: "ALS_611",
            role: "SLAVE",
            vehicleId: "24879a87-44e3-464e-8da9-56449f72b09f",
          },
          {
            deviceType: "AL_SENSOR",
            idSensor: "359",
            mac: "FF:FF:FE:67:11:AA",
            name: "ALS_359",
            role: "SLAVE",
            vehicleId: "24879a87-44e3-464e-8da9-56449f72b09f",
          },
        ],
        spareWheel: [
          {
            id: "3fb1cdbf-f70a-4cab-8465-415f1b14affa",
            tpmId: "",
            vehicleId: "24879a87-44e3-464e-8da9-56449f72b09f",
          },
          {
            id: "9a52ea07-304b-4c4b-9862-5a083e5bde8a",
            tpmId: "",
            vehicleId: "24879a87-44e3-464e-8da9-56449f72b09f",
          },
        ],
        vehicle: {
          description: "",
          id: "24879a87-44e3-464e-8da9-56449f72b09f",
          name: "",
          num: "",
          type: "SEMI_TRAILER",
          vehicleId: "97943391-f910-4728-b48d-3226bf1dd3fc",
        },
        wheels: [
          {
            axleId: "15c38d7b-0231-43dc-b0cf-f2d96f306a25",
            id: "db867f53-641b-4406-a19d-19a2ca767313",
            position: "LEFT_FRONT",
            tpmId: "FF:FF:FD:52:10:AA",
          },
          {
            axleId: "15c38d7b-0231-43dc-b0cf-f2d96f306a25",
            id: "e48b9d34-f852-4725-8368-a0baeba5fa6b",
            position: "RIGHT_FRONT",
            tpmId: "FF:FF:FD:53:10:AA",
          },
          {
            axleId: "f94b6eb8-6ad2-43aa-a9c5-a7c98224a65e",
            id: "14da0909-1ac6-4b96-b1ba-8fdbcc1c6344",
            position: "LEFT_FRONT",
            tpmId: "FF:FF:FD:54:10:AA",
          },
          {
            axleId: "f94b6eb8-6ad2-43aa-a9c5-a7c98224a65e",
            id: "d06f34ed-0e10-478c-90ae-e403d7cb5124",
            position: "RIGHT_FRONT",
            tpmId: "FF:FF:FD:3F:10:AA",
          },
          {
            axleId: "b4980551-2e4b-41a7-9dd2-99c0ab7119f8",
            id: "1b25c6e7-6f82-49cd-a8ea-3db300213a01",
            position: "LEFT_FRONT",
            tpmId: "FF:FF:FD:0E:10:AA",
          },
          {
            axleId: "b4980551-2e4b-41a7-9dd2-99c0ab7119f8",
            id: "3815e452-06e6-48d7-9a31-49ac8ce0935f",
            position: "RIGHT_FRONT",
            tpmId: "FF:FF:FD:55:10:AA",
          },
        ],
      },
    ],
    vehicleConfig: {
      airSprings: [],
      axles: [
        {
          circuitId: "20fafe52-dbcf-4a1f-9375-6ac4646f95a5",
          id: "b22e69e8-a98b-4cf8-af67-478385a2c78c",
          isLazy: false,
          num: 1,
        },
        {
          circuitId: "039cd9d0-a435-4bb2-9f6e-a7eec87d2893",
          id: "ed2db1c8-a559-4bbe-b213-ae76ab309433",
          isLazy: false,
          num: 2,
        },
      ],
      circuits: [
        {
          alsId: "FF:FF:FE:B5:11:AA",
          id: "20fafe52-dbcf-4a1f-9375-6ac4646f95a5",
          num: 1,
          suspension: "SPRING",
          vehicleId: "97943391-f910-4728-b48d-3226bf1dd3fc",
        },
        {
          alsId: "FF:FF:FE:B5:11:AA",
          id: "039cd9d0-a435-4bb2-9f6e-a7eec87d2893",
          num: 2,
          suspension: "AIR",
          vehicleId: "97943391-f910-4728-b48d-3226bf1dd3fc",
        },
      ],
      gaParams: [
        {
          id: "f112b929-9b2c-4754-a47d-e40e18df4343",
          vehicleId: "97943391-f910-4728-b48d-3226bf1dd3fc",
          type: "GET_PRESSURE_PARAM",
          gaParamsJson: {
            baseParam: {
              critically: {
                pressure: 500,
                temperature: 20,
              },
              insignificantly: {
                pressure: 50,
                temperature: 2,
              },
              workRange: {
                pressure: {
                  max: 9,
                  min: 7,
                },
                temperature: {
                  max: 40,
                  min: -20,
                },
              },
            },
            id: "f112b929-9b2c-4754-a47d-e40e18df4343",
          },
        },
        {
          id: "f819efda-1c8f-4a14-87b5-3430ba0aeae8",
          vehicleId: "97943391-f910-4728-b48d-3226bf1dd3fc",
          type: "GET_LOAD_PARAM",
          gaParamsJson: {
            axleParams: {
              "b22e69e8-a98b-4cf8-af67-478385a2c78c": {
                empty: 6000,
                loaded: 8500,
              },
              "ed2db1c8-a559-4bbe-b213-ae76ab309433": {
                empty: 6500,
                loaded: 9000,
              },
            },
            cargoWeightCalibrated: 17000,
            circuitParams: {
              "20fafe52-dbcf-4a1f-9375-6ac4646f95a5": {
                empty: 16530,
                loaded: 30520,
              },
              "039cd9d0-a435-4bb2-9f6e-a7eec87d2893": {
                empty: 1653,
                loaded: 3052,
              },
            },
            loadShiftFactor: 0,
            maxCargoWeight: 20000,
            id: "f819efda-1c8f-4a14-87b5-3430ba0aeae8",
          },
        },
      ],
      sensors: [
        {
          deviceType: "TP_SENSOR",
          idSensor: "507",
          mac: "FF:FF:FE:FB:10:AA",
          name: "TPS_507",
          role: "SLAVE",
          vehicleId: "97943391-f910-4728-b48d-3226bf1dd3fc",
        },
        {
          deviceType: "TP_SENSOR",
          idSensor: "521",
          mac: "FF:FF:FD:09:10:AA",
          name: "TPS_521",
          role: "SLAVE",
          vehicleId: "97943391-f910-4728-b48d-3226bf1dd3fc",
        },
        {
          deviceType: "TP_SENSOR",
          idSensor: "532",
          mac: "FF:FF:FD:14:10:AA",
          name: "TPS_532",
          role: "SLAVE",
          vehicleId: "97943391-f910-4728-b48d-3226bf1dd3fc",
        },
        {
          deviceType: "TP_SENSOR",
          idSensor: "519",
          mac: "FF:FF:FD:07:10:AA",
          name: "TPS_519",
          role: "SLAVE",
          vehicleId: "97943391-f910-4728-b48d-3226bf1dd3fc",
        },
        {
          deviceType: "TP_SENSOR",
          idSensor: "503",
          mac: "FF:FF:FE:F7:10:AA",
          name: "TPS_503",
          role: "SLAVE",
          vehicleId: "97943391-f910-4728-b48d-3226bf1dd3fc",
        },
        {
          deviceType: "TP_SENSOR",
          idSensor: "530",
          mac: "FF:FF:FD:12:10:AA",
          name: "TPS_530",
          role: "SLAVE",
          vehicleId: "97943391-f910-4728-b48d-3226bf1dd3fc",
        },
        {
          deviceType: "AL_SENSOR",
          idSensor: "437",
          mac: "FF:FF:FE:B5:11:AA",
          name: "ALS_437",
          role: "MASTER",
          vehicleId: "97943391-f910-4728-b48d-3226bf1dd3fc",
        },
      ],
      spareWheel: [
        {
          id: "31a35580-8a7e-4f62-b056-6cc71e7f0880",
          tpmId: "",
          vehicleId: "97943391-f910-4728-b48d-3226bf1dd3fc",
        },
      ],
      vehicle: {
        description: "",
        id: "97943391-f910-4728-b48d-3226bf1dd3fc",
        name: "",
        num: "",
        type: "TRUCK",
      },
      wheels: [
        {
          axleId: "b22e69e8-a98b-4cf8-af67-478385a2c78c",
          id: "bd916f1f-cb8b-4b9b-9f57-8c5bb28fd3e9",
          position: "LEFT_FRONT",
          tpmId: "FF:FF:FE:FB:10:AA",
        },
        {
          axleId: "b22e69e8-a98b-4cf8-af67-478385a2c78c",
          id: "4a2187fe-623d-4f31-9064-a9a0c8715308",
          position: "RIGHT_FRONT",
          tpmId: "FF:FF:FD:09:10:AA",
        },
        {
          axleId: "ed2db1c8-a559-4bbe-b213-ae76ab309433",
          id: "85ae21bd-25e5-4bf0-a311-84a59a02562e",
          position: "LEFT_FRONT",
          tpmId: "FF:FF:FD:14:10:AA",
        },
        {
          axleId: "ed2db1c8-a559-4bbe-b213-ae76ab309433",
          id: "80e4d032-d516-4616-a6ba-184c0af8240b",
          position: "LEFT_REAR",
          tpmId: "FF:FF:FD:07:10:AA",
        },
        {
          axleId: "ed2db1c8-a559-4bbe-b213-ae76ab309433",
          id: "3b190733-065e-4a42-8efc-408277e43f0a",
          position: "RIGHT_REAR",
          tpmId: "FF:FF:FE:F7:10:AA",
        },
        {
          axleId: "ed2db1c8-a559-4bbe-b213-ae76ab309433",
          id: "3707b0b6-60f7-4cc7-8646-de29c5b879e4",
          position: "RIGHT_FRONT",
          tpmId: "FF:FF:FD:12:10:AA",
        },
      ],
    },
  };
  const vehicleTelephone = "123456789";
  const vehibleEmail = "user@mail.cru";
  const serviceList = [
    { serviseName: "GETpressure", contentCode: "38" },
    { serviseName: "GETaxle", contentCode: "37" },
  ];

  const [service, setService] = useState(serviceList[0].serviseName);
  const getLogs = () => {
    if (service === "GETpressure")
      return {
        service: "GETpressure",
        schemaVersion: 1,
        timeStamp: 1795074518408,
        environment: {
          device: {
            manufacturer: "KENSHI",
            model: "Pad Pro E90",
            androidRelease: "14",
            appVersionName: "1.0.27",
            appVersionCode: 28,
            batteryPercent: 71,
            charging: false,
            networkType: "wifi",
            internetValidated: true,
          },
          location: {
            status: "available",
            latitude: 51.7078217,
            longitude: 39.1790323,
            accuracyMeters: 48.9,
            measuredAtMs: 1795074518325,
            ageMs: 68,
          },
          weather: {
            status: "available",
            temperatureC: 8.95,
            humidityPercent: 100,
            pressureHpa: 996,
            observedAtMs: 1795073914000,
            fetchedAtMs: 1795073913632,
            fromCache: true,
          },
        },
        wheels: {
          wheels: [
            {
              numAxle: 1,
              wheelPosition: "LEFT_FRONT",
              statusPressure: "MIN_WORK_RANGE",
              statusTemperature: "STABLE",
              sensor: {
                mac: "FF:FF:FE:FB:10:AA",
                pressure: 450,
                battery: 2956,
                temperature: 23,
                rssi: -83,
                status: "ONLINE",
              },
            },
            {
              numAxle: 1,
              wheelPosition: "RIGHT_FRONT",
              statusPressure: "MIN_WORK_RANGE",
              statusTemperature: "STABLE",
              sensor: {
                mac: "FF:FF:FD:09:10:AA",
                pressure: 0,
                battery: 2958,
                temperature: 23,
                rssi: -67,
                status: "ONLINE",
              },
            },
            {
              numAxle: 2,
              wheelPosition: "LEFT_FRONT",
              statusPressure: "MIN_WORK_RANGE",
              statusTemperature: "STABLE",
              sensor: {
                mac: "FF:FF:FD:14:10:AA",
                pressure: 0,
                battery: 2960,
                temperature: 23,
                rssi: -64,
                status: "ONLINE",
              },
            },
            {
              numAxle: 2,
              wheelPosition: "LEFT_REAR",
              statusPressure: "MIN_WORK_RANGE",
              statusTemperature: "STABLE",
              sensor: {
                mac: "FF:FF:FD:07:10:AA",
                pressure: 0,
                battery: 2964,
                temperature: 23,
                rssi: -67,
                status: "ONLINE",
              },
            },
            {
              numAxle: 2,
              wheelPosition: "RIGHT_REAR",
              statusPressure: "MIN_WORK_RANGE",
              statusTemperature: "STABLE",
              sensor: {
                mac: "FF:FF:FE:F7:10:AA",
                pressure: 0,
                battery: 2976,
                temperature: 22,
                rssi: -66,
                status: "ONLINE",
              },
            },
            {
              numAxle: 2,
              wheelPosition: "RIGHT_FRONT",
              statusPressure: "MIN_WORK_RANGE",
              statusTemperature: "STABLE",
              sensor: {
                mac: "FF:FF:FD:12:10:AA",
                pressure: 0,
                battery: 2956,
                temperature: 23,
                rssi: -75,
                status: "ONLINE",
              },
            },
            {
              numAxle: 1,
              wheelPosition: "LEFT_FRONT",
              statusPressure: "MIN_WORK_RANGE",
              statusTemperature: "STABLE",
              sensor: {
                mac: "FF:FF:FD:52:10:AA",
                pressure: 0,
                battery: 2938,
                temperature: 23,
                rssi: -68,
                status: "ONLINE",
              },
            },
            {
              numAxle: 1,
              wheelPosition: "RIGHT_FRONT",
              statusPressure: "MIN_WORK_RANGE",
              statusTemperature: "STABLE",
              sensor: {
                mac: "FF:FF:FD:53:10:AA",
                pressure: 0,
                battery: 2944,
                temperature: 23,
                rssi: -66,
                status: "ONLINE",
              },
            },
            {
              numAxle: 2,
              wheelPosition: "LEFT_FRONT",
              statusPressure: "MIN_WORK_RANGE",
              statusTemperature: "STABLE",
              sensor: {
                mac: "FF:FF:FD:54:10:AA",
                pressure: 0,
                battery: 2956,
                temperature: 23,
                rssi: -70,
                status: "ONLINE",
              },
            },
            {
              numAxle: 2,
              wheelPosition: "RIGHT_FRONT",
              statusPressure: "MIN_WORK_RANGE",
              statusTemperature: "STABLE",
              sensor: {
                mac: "FF:FF:FD:3F:10:AA",
                pressure: 0,
                battery: 2948,
                temperature: 23,
                rssi: -81,
                status: "ONLINE",
              },
            },
            {
              numAxle: 3,
              wheelPosition: "LEFT_FRONT",
              statusPressure: "MIN_WORK_RANGE",
              statusTemperature: "STABLE",
              sensor: {
                mac: "FF:FF:FD:0E:10:AA",
                pressure: 0,
                battery: 2972,
                temperature: 23,
                rssi: -72,
                status: "ONLINE",
              },
            },
            {
              numAxle: 3,
              wheelPosition: "RIGHT_FRONT",
              statusPressure: "MIN_WORK_RANGE",
              statusTemperature: "STABLE",
              sensor: {
                mac: "FF:FF:FD:55:10:AA",
                pressure: 0,
                battery: 2934,
                temperature: 23,
                rssi: -62,
                status: "ONLINE",
              },
            },
          ],
        },
      };
    if (service === "GETaxle")
      return {
        service: "GETaxle",
        schemaVersion: 1,
        timeStamp: 1795074900690,
        environment: {
          device: {
            manufacturer: "KENSHI",
            model: "Pad Pro E90",
            androidRelease: "14",
            appVersionName: "1.0.40",
            appVersionCode: 41,
            batteryPercent: 69,
            charging: false,
            networkType: "wifi",
            internetValidated: true,
          },
          location: {
            status: "available",
            latitude: 51.7077513,
            longitude: 39.1793479,
            accuracyMeters: 22.244,
            speedMetersPerSecond: 29.791199,
            measuredAtMs: 1795074900592,
            ageMs: 76,
          },
          weather: {
            status: "available",
            temperatureC: 8.95,
            humidityPercent: 100,
            pressureHpa: 996,
            observedAtMs: 1795074589000,
            fetchedAtMs: 1795074588578,
            fromCache: true,
          },
        },
        axles: {
          axles: [
            {
              num: 1,
              weight: 8675,
              cargo: 2675,
              percent: 90,
              sensor: [
                {
                  mac: "FF:FF:FE:B5:11:AA",
                  pressure: 3150,
                  battery: 3572,
                  temperature: 22,
                  rssi: -73,
                  status: "ONLINE",
                },
              ],
            },
            {
              num: 2,
              weight: 9175,
              cargo: 2675,
              percent: 90,
              sensor: [
                {
                  mac: "FF:FF:FE:B5:11:AA",
                  pressure: 3150,
                  battery: 3572,
                  temperature: 22,
                  rssi: -73,
                  status: "ONLINE",
                },
              ],
            },
            {
              num: 1,
              weight: 6318,
              cargo: 4318,
              percent: 91,
              sensor: [
                {
                  mac: "FF:FF:FE:67:11:AA",
                  pressure: 3130,
                  battery: 3548,
                  temperature: 23,
                  rssi: -60,
                  status: "ONLINE",
                },
                {
                  mac: "FF:FF:FD:63:11:AA",
                  pressure: 3150,
                  battery: 3588,
                  temperature: 22,
                  rssi: -61,
                  status: "ONLINE",
                },
              ],
            },
            {
              num: 2,
              weight: 6318,
              cargo: 4318,
              percent: 91,
              sensor: [
                {
                  mac: "FF:FF:FE:67:11:AA",
                  pressure: 3130,
                  battery: 3548,
                  temperature: 23,
                  rssi: -60,
                  status: "ONLINE",
                },
                {
                  mac: "FF:FF:FD:63:11:AA",
                  pressure: 3150,
                  battery: 3588,
                  temperature: 22,
                  rssi: -61,
                  status: "ONLINE",
                },
              ],
            },
            {
              num: 3,
              weight: 6318,
              cargo: 4318,
              percent: 91,
              sensor: [
                {
                  mac: "FF:FF:FE:67:11:AA",
                  pressure: 3130,
                  battery: 3548,
                  temperature: 23,
                  rssi: -60,
                  status: "ONLINE",
                },
                {
                  mac: "FF:FF:FD:63:11:AA",
                  pressure: 3150,
                  battery: 3588,
                  temperature: 22,
                  rssi: -61,
                  status: "ONLINE",
                },
              ],
            },
          ],
        },
      };
  };
  const getTimePointList = function () {
    return service === "GETpressure"
      ? ["1795090680", "1795090681", "1795090682", "1795090683"]
      : [
          "1795090900",
          "1795090901",
          "1795090902",
          "1795090903",
          "1795090904",
          "1795090905",
          "1795090906",
          "1795090907",
          "1795090908",
          "1795090909",
          "1795090910",
          "1795090911",
        ];
  };
  const logs = getLogs();
  let yes = getContent("70")
  let no = getContent('71')
  const getLogsArr = (function () {
    return service === "GETpressure"
      ? [
          // { grandTitle: getContent("42") },

          {
            title: null,
            content: [
              {
                desc: getContent("43"),
                value: formatClientDate(logs.timeStamp),
              },
            ],
          },

          {
            title: getContent("44"),
            content: [
              {
                desc: getContent("45"),
                value: logs.environment.device.manufacturer,
              },
              { desc: getContent("46"), value: logs.environment.device.model },
              {
                desc: getContent("47"),
                value: logs.environment.device.androidRelease,
              },
              {
                desc: getContent("48"),
                value: logs.environment.device.appVersionName,
              },
              {
                desc: getContent("49"),
                value: logs.environment.device.batteryPercent,
              },
              {
                desc: getContent(
                  "50",
                ) /* "Шла ли в этот момент зарядка батареии устройства:" */,
                value: logs.environment.device.charging
                  ? getContent("70") /*Да*/
                  : getContent("71") /*Нет*/,
              },
              {
                desc: getContent(
                  "51"
                ) /* Способ подключения устройства к сети:*/,
                value: logs.environment.device.networkType,
              },
              {
                desc: getContent(
                  "52"
                ) /*Было ли подключено устройства к сети:*/,
                value: logs.environment.device.internetValidated
                  ? getContent("70") /*Да*/
                  : getContent("71") /*Нет*/,
              },
            ],
          },

          {
            title: getContent("53") /*Логи местоположения*/,
            content: [
              {
                desc: getContent("54") /*Статус:*/,
                value:
                  logs.environment.location.status === "available"
                    ? getContent("62") /*"Доступен"*/
                    : getContent("63") /*"Недоступен"*/,
              },
              {
                desc: getContent("55") /*Широта, в градусах:*/,
                value: logs.environment.location.latitude,
              },
              {
                desc: getContent("56") /*Долгота, в градусах:*/,
                value: logs.environment.location.longitude,
              },
              {
                desc: getContent("57") /*Точность навигации, в метрах:*/,
                value: logs.environment.location.accuracyMeters,
              },
              {
                desc: getContent("59") /*Временная метка:*/,
                value: logs.environment.location.measuredAtMs,
              },
              { desc: "ageMs:" /**/, value: logs.environment.location.ageMs },
            ],
          },

          {
            title: getContent("60") /*Логи погоды*/,
            content: [
              {
                desc: getContent("61") /*Статус:*/,
                value:
                  logs.environment.weather.status === "available"
                    ? getContent("62") /*"Доступен"*/
                    : getContent("63") /*"Недоступен"*/,
              },
              {
                desc: getContent("64") /*Температура, в С:*/,
                value: logs.environment.weather.temperatureC,
              },
              {
                desc: getContent("65") /*Влажность:*/,
                value: logs.environment.weather.humidityPercent,
              },
              {
                desc: getContent("66") /*Давление в мм ртутного столба:*/,
                value: logs.environment.weather.pressureHpa,
              },
              {
                desc: getContent("67") /*Время наблюдения:*/,
                value: logs.environment.weather.observedAtMs,
              },
              {
                desc: getContent("68") /*Время отправки данных:*/,
                value: logs.environment.weather.fetchedAtMs,
              },
              {
                desc: getContent("69") /*Было отпралено из сохраненных:*/,
                value: logs.environment.weather.fromCache
                  ? getContent("70") /*Да*/
                  : getContent("71") /*Нет*/,
              },
              //  {desc: getContent('')/**/, value: logs.environment.weather.},
              //  {desc: getContent('')/**/, value: logs.environment.weather.},
              //  {desc: getContent('')/**/, value: logs.environment.weather.},
            ],
          },
        ]
      : service === "GETaxle"
        ? [
            // {
            //   grandTitle:
            //     getContent(
            //       "73",
            //     ) /* `Логи сервиса "Нагрузка на ось" общие для всегo транспортного средства`*/,
            // },

            {
              title: null,
              content: [
                {
                  desc: getContent("43"),
                  value: formatClientDate(logs.timeStamp),
                },
              ],
            },

            {
              title: getContent("44"),
              content: [
                {
                  desc: getContent("45"),
                  value: logs.environment.device.manufacturer,
                },
                {
                  desc: getContent("46"),
                  value: logs.environment.device.model,
                },
                {
                  desc: getContent("47"),
                  value: logs.environment.device.androidRelease,
                },
                {
                  desc: getContent("48"),
                  value: logs.environment.device.appVersionName,
                },
                {
                  desc: getContent("49"),
                  value: logs.environment.device.batteryPercent,
                },
                {
                  desc: getContent(
                    "50",
                  ) /* "Шла ли в этот момент зарядка батареии устройства:" */,
                  value: logs.environment.device.charging
                    ? getContent("70") /*Да*/
                    : getContent("71") /*Нет*/,
                },
                {
                  desc: getContent(
                    "51",
                  ) /* Способ подключения устройства к сети:*/,
                  value: logs.environment.device.networkType,
                },
                {
                  desc: getContent(
                    "52",
                  ) /*Было ли подключено устройства к сети:*/,
                  value: logs.environment.device.internetValidated
                    ? getContent("70") /*Да*/
                    : getContent("71") /*Нет*/,
                   
                },
              ],
            },

            {
              title: getContent("53") /*Логи местоположения*/,
              content: [
                {
                  desc: getContent("54") /*Статус:*/,
                  value:
                    logs.environment.location.status === "available"
                      ? getContent("62") /*"Доступен"*/
                      : getContent("63") /*"Недоступен"*/,
                },
                {
                  desc: getContent("55") /*Широта, в градусах:*/,
                  value: logs.environment.location.latitude,
                },
                {
                  desc: getContent("56") /*Долгота, в градусах:*/,
                  value: logs.environment.location.longitude,
                },
                {
                  desc: getContent("57") /*Точность навигации, в метрах:*/,
                  value: logs.environment.location.accuracyMeters,
                },
                {
                  desc: getContent("72") /*Скорость, согласно навигации:*/,
                  value: logs.environment.location.speedMetersPerSecond,
                },
                {
                  desc: getContent("59") /*Временная метка:*/,
                  value: logs.environment.location.measuredAtMs,
                },
                { desc: "ageMs:" /**/, value: logs.environment.location.ageMs },
              ],
            },

            {
              title: getContent("60") /*Логи погоды*/,
              content: [
                {
                  desc: getContent("61") /*Статус:*/,
                  value:
                    logs.environment.weather.status === "available"
                      ? getContent("62") /*"Доступен"*/
                      : getContent("63") /*"Недоступен"*/,
                },
                {
                  desc: getContent("64") /*Температура, в С:*/,
                  value: logs.environment.weather.temperatureC,
                },
                {
                  desc: getContent("65") /*Влажность:*/,
                  value: logs.environment.weather.humidityPercent,
                },
                {
                  desc: getContent("66") /*Давление в мм ртутного столба:*/,
                  value: logs.environment.weather.pressureHpa,
                },
                {
                  desc: getContent("67") /*Время наблюдения:*/,
                  value: logs.environment.weather.observedAtMs,
                },
                {
                  desc: getContent("68") /*Время отправки данных:*/,
                  value: logs.environment.weather.fetchedAtMs,
                },
                {
                  desc: getContent("69") /*Было отпралено из сохраненных:*/,
                  // value: logs.environment.weather.fromCache
                  //   ? getContent("70") /*Да*/
                  //   : getContent("71") /*Нет*/,
                  value: logs.environment.weather.fromCache
                     ? yes /*Да*/
                    : no /*Нет*/,
                },
                //  {desc: getContent('')/**/, value: logs.environment.weather.},
                //  {desc: getContent('')/**/, value: logs.environment.weather.},
                //  {desc: getContent('')/**/, value: logs.environment.weather.},
              ],
            },
          ]
        : null;
  })();
  const timePointList = getTimePointList();
  const [timePoint, setTimePoint] = useState(timePointList.length - 1);
  return (
    <>
      <header className="account-header">
        <div className="account-identity account-phone">
          {" "}
          Ваш номер телефона:{" "}
          <span className="account-identity-value">+7(123)456-78-90</span>{" "}
        </div>{" "}
        <button
          className="account-action-button add-phone-button"
          type="button"
        >
          {" "}
          Добавить номер телефона{" "}
        </button>
        <form className="account-form modal-form phone-form">
          <fieldset className="form-fieldset">
            <legend className="form-legend">Введите номер телефона</legend>{" "}
            <label className="form-label" htmlFor="ownPhone">
              Телефон
            </label>{" "}
            <input
              className="form-input"
              type="tel"
              id="ownPhone"
              placeholder="+7(123)4567890"
              autoComplete="tel"
            />
            <div className="form-error">
              {" "}
              Введите корректный номер телефона{" "}
            </div>
          </fieldset>{" "}
          <button className="form-submit-button" type="submit">
            {" "}
            Получить код подтверждения по СМС
          </button>
        </form>
        <form className="account-form modal-form verification-form verification-form-sms">
          <fieldset className="form-fieldset">
            <legend className="form-legend">
              {" "}
              Введите код подтверждения полученный по СМС{" "}
            </legend>{" "}
            <label className="form-label" htmlFor="ownSmsCode">
              {" "}
              Код доступа{" "}
            </label>{" "}
            <input
              className="form-input verification-code-input"
              type="text"
              id="ownSmsCode"
              placeholder="XXXXX"
            />
            <div className="form-error"> Введите корректный код доступа </div>
            <div className="code-timer">
              {" "}
              100 <span className="code-timer-unit">секунд</span>{" "}
            </div>
          </fieldset>{" "}
          <button className="form-submit-button" type="submit">
            {" "}
            Отправить код регистрации{" "}
          </button>
        </form>
        <div className="account-identity account-email">
          {" "}
          Ваш адрес электронной почты:{" "}
          <span className="account-identity-value">your@mail.com</span>{" "}
        </div>{" "}
        <button
          className="account-action-button add-email-button"
          type="button"
        >
          {" "}
          Добавить адрес электронной почты{" "}
        </button>
        <form className="account-form modal-form email-form">
          <fieldset className="form-fieldset">
            <legend className="form-legend">Введите Email</legend>{" "}
            <label className="form-label" htmlFor="ownEmail">
              Email
            </label>{" "}
            <input
              className="form-input"
              type="email"
              id="ownEmail"
              placeholder="your@email.com"
              autoComplete="email"
            />
            <div className="form-error"> Введите корректный email </div>
          </fieldset>{" "}
          <button className="form-submit-button" type="submit">
            {" "}
            Получить код подтверждения на эл. почту
          </button>
        </form>
        <form className="account-form modal-form verification-form verification-form-email">
          <fieldset className="form-fieldset">
            <legend className="form-legend">
              {" "}
              Введите код подтверждения полученный по email{" "}
            </legend>{" "}
            <label className="form-label" htmlFor="onwEmailCode">
              {" "}
              Код доступа{" "}
            </label>{" "}
            <input
              className="form-input verification-code-input"
              type="text"
              id="onwEmailCode"
              placeholder="XXXXX"
            />
            <div className="form-error">
              {" "}
              Введите корректный код подтверждения{" "}
            </div>
            <div className="code-timer">
              {" "}
              100 <span className="code-timer-unit">секунд</span>{" "}
            </div>
          </fieldset>{" "}
          <button className="form-submit-button" type="submit">
            {" "}
            Отправить код подтверждения{" "}
          </button>
        </form>
      </header>

      <div className="vehicleConfig">
        <h1 className="vehicleConfig__mainTitle mainTitle">
          Конфигурация транспортного средства и логи
        </h1>
        <div className="identifyingDataList vehicleConfig__identifyingDataList">
          <div className="identifyingData identifyingDataList__identifyingData">
            <span className="identifyingData__description">
              Телефон аккаунта:
            </span>
            {vehicleTelephone}
          </div>
          <div className="identifyingData identifyingDataList__identifyingData">
            <span className="identifyingData__description">
              Email аккаунта:
            </span>
            {vehibleEmail}
          </div>
        </div>
        <form className="vehicleConfig__dateDiapasonBlock">
          <fieldset>
            <legend className="dateDiapasonBlock__title">
              Выберите диапазон дат, для просмотра логов в этом диапазоне
            </legend>
            <label className="dateDiapasonBlock__inputLabel inputLabel">
              <input
                type="date"
                className="dateDiapasonBlock__input dateInput"
              />
              Начало периода
            </label>
            <label className="dateDiapasonBlock__inputLabel inputLabel">
              <input
                type="date"
                className="dateDiapasonBlock__input dateInput"
              />
              Конец периода
            </label>
            <div className="dateDiapasonBlock__dateMessage dateMessage">
              Вы ошиблись с диапазоном дат
            </div>
            <button className="">Выбрать</button>
          </fieldset>
        </form>
        <div className="wholeVehicle vehicleConfig__wholeVehicle">
          <div className="wholeVehicle__commonProperty commonPropertyWholeVehicle">
            <h2 className="commonPropertyWholeVehicle__title titleWholeVehicle">
              Транспортное средств
            </h2>
            <form className="servises wholeVehicle__servises">
              <fieldset>
                <legend className="servises__title">
                  Сервисы на данном транспортном средстве
                </legend>
                {/* {serviceList.map((element, i) => {
                  return <label className="servise__inputLabel inputLabel" key={i}>
                  <input
                    type="radio"
                    name="servises"
                    className="servises__input serviseInput"
                    value={element.serviseName}
                    onChange={() => {console.log(element.serviseName)}}
                  />
                  {getContent(element.contentCode)}
                </label>
                })} */}
                <ServiceList
                  serviceList={serviceList}
                  fun={(serviceName) => {
                    setService(serviceName);
                  }}
                />
              </fieldset>
              {/* <div>{service}</div> */}
            </form>
            <div className="commonPropertyWholeVehicle__timePointList timePointListBlock">
              <h3 className="timePointListBlock__title">
                Даты сохранения логов в рамках указанного диапазона
              </h3>
              <ul className="timePointListBlock__list">
                <TimePointList
                  timePointList={timePointList}
                  fun={(index) => setTimePoint(index)}
                />
              </ul>
              {/* <div>{(new Date(timePointList[timePoint] * 1000)).toString()}</div>
              <div>{timePoint}</div> */}
            </div>
          </div>

          <div className="vehicle wholeVehicle__vehicle">
            <div className="vehicle__commonProperty commonPropertyVehicle">
              <h2 className="commonPropertyVehicle__title titleVehicle">
                {service === "GETaxle"
                  ? getContent("73")
                  : service === "GETpressure"
                    ? getContent("42")
                    : null}
              </h2>
              <div className="gaParams gaParams__load vehicle__gaParams">
                {getLogsArr.map((elem, i) => {
                  return (
                    <div className="logs gaParams__logs" key={i}>
                      {elem.title ? (
                        <h4 className="logs__title">{elem.title}</h4>
                      )  : null}
                      {elem.content.map((e, y) => {
                        return (
                          <div className="tooltip logs__prop" key={y}>
                            <span className="tooltipText logs__description">
                              {e.desc}
                            </span>
                            {e.value}
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

         

          <WholeVehicle vehicleConf={config?.vehicleConfig} service={service} logs={logs} />


          <div className="vehicle wholeVehicle__vehicle">
            <div className="vehicle__commonProperty commonPropertyVehicle">
              <h2 className="commonPropertyVehicle__title titleVehicle">
                Тягач
              </h2>
              <div className="tooltip commonPropertyVehicle__prop">
                {" "}
                <span className="tooltipText commonPropertyVehicle__description">
                  Уникальный идентификатор ТС
                </span>{" "}
                {"{"}vehicle_conf.whicleConf.vehicle.id{"}"}{" "}
              </div>
              <div className="tooltip commonPropertyVehicle__prop">
                {" "}
                <span className="tooltipText commonPropertyVehicle__description">
                  Название транспортного средства
                </span>{" "}
                {"{"}vehicle_conf.whicleConf.vehicle.name{"}"}{" "}
                <div className="commonPropertyVehicle__changeProp">
                  {" "}
                  <button className="changeProp__button changeProp__button_change">
                    Изменть
                  </button>
                  <form className="changeProp__form">
                    {" "}
                    <label className="changeProp__label">
                      <input className="changeProp__input" type="text" />
                      Название транспортного средства
                    </label>{" "}
                    <button className="changeProp__button changeProp__button_save">
                      Сохранить
                    </button>{" "}
                    <button className="changeProp__button changeProp__button_cansel">
                      Отменить
                    </button>{" "}
                  </form>
                </div>
              </div>
              <div className="tooltip commonPropertyVehicle__prop">
                {" "}
                <span className="tooltipText commonPropertyVehicle__description">
                  Государственный номер
                </span>
                {"{"}vehicle_conf.whicleConf.vehicle.num{"}"}{" "}
                <div className="commonPropertyVehicle__changeProp">
                  <button className="changeProp__button changeProp__button_change">
                    Изменть
                  </button>
                  <form className="changeProp__form">
                    {" "}
                    <label className="changeProp__label">
                      <input className="changeProp__input" type="text" />
                      Государственный номер
                    </label>{" "}
                    <button className="changeProp__button changeProp__button_save">
                      Сохранить
                    </button>{" "}
                    <button className="changeProp__button changeProp__button_cansel">
                      Отменить
                    </button>{" "}
                  </form>
                </div>
              </div>
              <div className="tooltip commonPropertyVehicle__prop">
                {" "}
                <span className="tooltipText commonPropertyVehicle__description">
                  Тип транспортного средства
                </span>
                {"{"}vehicle_conf.vehicleConfig.vehicle.type{"}"}{" "}
              </div>
              <div className="tooltip commonPropertyVehicle__prop">
                {" "}
                <span className="tooltipText commonPropertyVehicle__description">
                  Произвольное описание траспортного средства
                </span>{" "}
                {"{"}vehicle_conf.vehicleConfig.vehicle.description{"}"}{" "}
                <div className="commonPropertyVehicle__changeProp">
                  {" "}
                  <button className="changeProp__button changeProp__button_change">
                    Изменть
                  </button>
                  <form className="changeProp__form">
                    {" "}
                    <label className="changeProp__label">
                      <input className="changeProp__input" type="text" />
                      Произвольное описание траспортного средства
                    </label>{" "}
                    <button className="changeProp__button changeProp__button_save">
                      Сохранить
                    </button>{" "}
                    <button className="changeProp__button changeProp__button_cansel">
                      Отменить
                    </button>{" "}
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
                    <span className="tooltip-textlogs__description">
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

              <div className="gaParams gaParams__pressure vehicle__gaParams">
                <h3 className="gaParams__title">
                  Для сервиса "Давление в шинах"
                </h3>
                <div className="tooltip gaParams__prop">
                  {" "}
                  <span className="tooltipText gaParams__description">
                    Рабочий диапазон давления: min
                  </span>{" "}
                  {"{"}workRange.pressure.min{"}"}{" "}
                </div>
                <div className="tooltip gaParams__prop">
                  {" "}
                  <span className="tooltipText gaParams__description">
                    Рабочий диапазон давления: max{" "}
                  </span>{" "}
                  {"{"}workRange.pressure.max{"}"}{" "}
                </div>
                <div className="tooltip gaParams__prop">
                  {" "}
                  <span className="tooltipText gaParams__description">
                    Рабочий диапазон температуры: min
                  </span>{" "}
                  {"{"}workRange.temperature.min{"}"}{" "}
                </div>
                <div className="tooltip gaParams__prop">
                  {" "}
                  <span className="tooltipText gaParams__description">
                    Рабочий диапазон тепмпературы: max
                  </span>{" "}
                  {"{"}workRange.temperature.max{"}"}{" "}
                </div>
                <div className="tooltip gaParams__prop">
                  {" "}
                  <span className="tooltipText gaParams__description">
                    Критический порог давления: превышение (аварийная
                    сигнализация)
                  </span>{" "}
                  {"{"}critically.pressure{"}"}{" "}
                </div>
                <div className="tooltip gaParams__prop">
                  {" "}
                  <span className="tooltipText gaParams__description">
                    Критический порог тепмпературы: превышение (аварийная
                    сигнализация){" "}
                  </span>{" "}
                  {"{"}critically.temperature{"}"}{" "}
                </div>
                <div className="tooltip gaParams__prop">
                  {" "}
                  <span className="tooltipText gaParams__description">
                    Незначительное отклонение давления: превышение
                    (предупреждение)
                  </span>{" "}
                  {"{"}insignificantly.pressure{"}"}{" "}
                </div>
                <div className="tooltip gaParams__prop">
                  {" "}
                  <span className="tooltipText gaParams__description">
                    Незначительное отклонение тепмпературы: превышение
                    (предупреждение)
                  </span>{" "}
                  {"{"}insignificantly.temperature{"}"}{" "}
                </div>
              </div>
              <div className="gaParams gaParams__relay">
                <h3 className="gaParams__title">
                  При использовании ретрансляторов
                </h3>
                <div className="tooltip gaParams__prop">
                  {" "}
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
              </div>
            </div>
            <div className="circuit vehicle__circuit">
              <div className="circuit__commonProperty commonPropertyCircuit">
                <h2 className="commonPropertyCircuit__title titleCircuit">
                  Контур
                </h2>
                <div className="tooltip commonPropertyCircuit__prop">
                  {" "}
                  <span className="tooltipText commonPropertyCircuit__description">
                    Уникальный идентификатор контура
                  </span>{" "}
                  {"{"}id{"}"}{" "}
                </div>
                <div className="tooltip  commonPropertyCircuit__prop">
                  {" "}
                  <span className="tooltipText commonPropertyCircuit__description">
                    Номер контура
                  </span>{" "}
                  {"{"}num{"}"}
                </div>
                <div className="tooltip  commonPropertyCircuit__prop">
                  {" "}
                  <span className="tooltipText commonPropertyCircuit__description">
                    Тип подвески: AIR (пневмо), SPRING (рессорная)
                  </span>{" "}
                  {"{"}suspension{"}"}{" "}
                </div>
                <div className="gaParams__load gaParams circuit__gaParams">
                  <h3 className="gaParams__title">
                    Для сервиса "Нагрузка на ось
                  </h3>
                  <div className="tooltip gaParams__prop">
                    {" "}
                    <span className="tooltipText gaParams__description">
                      Давление (кПа) в контуре при пустом TC
                    </span>{" "}
                    {"{"}circuitParams:empty{"}"}{" "}
                  </div>
                  <div className="tooltip gaParams__prop">
                    {" "}
                    <span className="tooltipText gaParams__description">
                      Давление (кПа) в контуре при нагруженном TC
                    </span>{" "}
                    {"{"}circuitParams:loaded{"}"}{" "}
                  </div>
                  <div className="logs gaParams__logs">
                    <h4 className="logs__title">
                      Лог для сервиса "Нагрузка на ось"
                    </h4>
                    <div className="tooltip logs__prop">
                      {" "}
                      <span className="tooltipText logs__description">
                        Давление:{" "}
                      </span>{" "}
                      {"{"}
                      {"}"}{" "}
                    </div>
                    <div className="tooltip logs__prop">
                      {" "}
                      <span className="tooltipText logs__description">
                        Батарея:
                      </span>{" "}
                      {"{"}
                      {"}"}{" "}
                    </div>
                    <div className="tooltip logs__prop">
                      {" "}
                      <span className="tooltipText logs__description">
                        Температура:{" "}
                      </span>{" "}
                      {"{"}
                      {"}"}{" "}
                    </div>
                    <div className="tooltip logs__prop">
                      {" "}
                      <span className="tooltipText logs__description">
                        RSSI
                      </span>{" "}
                      {"{"}
                      {"}"}{" "}
                    </div>
                    <div className="tooltip logs__prop">
                      {" "}
                      <span className="tooltipText logs__description">
                        Статус
                      </span>{" "}
                      {"{"}
                      {"}"}{" "}
                    </div>
                  </div>
                </div>
              </div>
              <div className="sensor sensor_al sensor_left">
                <div className="sensor__commonProperty">
                  <h2 className="commonPropertySensor__title titleSensor">
                    Датчик "Нагрузка на ось"
                  </h2>
                  <div className="tooltip commonPropertySensor__prop">
                    {" "}
                    <span className="tooltipText commonPropertySensor__description">
                      Идентификатор датчика
                    </span>{" "}
                    {"{"}idSensor{"}"}{" "}
                  </div>
                  <div className="tooltip commonPropertySensor__prop">
                    {" "}
                    <span className="tooltipText commonPropertySensor__description">
                      MAC-адрес датчика ALS
                    </span>{" "}
                    {"{"}FF:FF:FE:F9:10:AA{"}"}{" "}
                  </div>
                  <div className="tooltip commonPropertySensor__prop">
                    {" "}
                    <span className="tooltipText">Имя датчика</span> {"{"}name
                    {"}"}{" "}
                  </div>
                  <div className="tooltip commonPropertySensor__prop">
                    {" "}
                    <span className="tooltipText commonPropertySensor__description">
                      Роль (MASTER или SLAVE)
                    </span>{" "}
                    {"{"}role{"}"}{" "}
                  </div>
                </div>
              </div>
              <div className="sensor sensor_al sensor_right">
                <div className="sensor__commonProperty">
                  <h2 className="commonPropertySensor__title titleSensor">
                    Датчик "Нагрузка на ось"
                  </h2>
                  <div className="tooltip commonPropertySensor__prop">
                    {" "}
                    <span className="tooltipText commonPropertySensor__description">
                      Идентификатор датчика
                    </span>{" "}
                    {"{"}idSensor{"}"}{" "}
                  </div>
                  <div className="tooltip commonPropertySensor__prop">
                    {" "}
                    <span className="tooltipText commonPropertySensor__description">
                      MAC-адрес датчика ALS
                    </span>{" "}
                    {"{"}FF:FF:FE:F9:10:AA{"}"}{" "}
                  </div>
                  <div className="tooltip commonPropertySensor__prop">
                    {" "}
                    <span className="tooltipText commonPropertySensor__description">
                      Имя датчика
                    </span>{" "}
                    {"{"}name{"}"}
                  </div>
                  <div className="tooltip commonPropertySensor__prop">
                    {" "}
                    <span className="tooltipText commonPropertySensor__description">
                      Роль (MASTER или SLAVE)
                    </span>{" "}
                    {"{"}role{"}"}{" "}
                  </div>
                </div>
              </div>
              <div className="axle circuit__axle">
                <div className="axle__commonProperty commonPropertyAxle">
                  <h2 className="commonPropertyAxle__title commonPropertyAxle">
                    Ось
                  </h2>
                  <div className="tooltip commonPropertyAxle__prop">
                    {" "}
                    <span className="tooltipText  commonPropertyAxle__description">
                      Уникальный идентификатор оси
                    </span>{" "}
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
                          Вес (кг):{" "}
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
                        </span>{" "}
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
                        {"{"}name{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>{" "}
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
                        </span>{" "}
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
                        {"{"}name{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>{" "}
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
                        </span>{" "}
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
                        {"{"}name{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>{" "}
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
                        </span>{" "}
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
                        {"{"}name{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>{" "}
                        {"{"}role{"}"}{" "}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="axle circuit__axle">
                <div className="axle__commonProperty commonPropertyAxle">
                  <h2 className="commonPropertyAxle__title commonPropertyAxle">
                    Ось
                  </h2>
                  <div className="tooltip commonPropertyAxle__prop">
                    {" "}
                    <span className="tooltipText  commonPropertyAxle__description">
                      Уникальный идентификатор оси
                    </span>{" "}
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
                          Вес (кг):{" "}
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
                        </span>{" "}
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
                        {"{"}name{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>{" "}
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
                        </span>{" "}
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
                        {"{"}name{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>{" "}
                        {"{"}role{"}"}{" "}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="axle circuit__axle">
                <div className="axle__commonProperty commonPropertyAxle">
                  <h2 className="commonPropertyAxle__title commonPropertyAxle">
                    Ось
                  </h2>
                  <div className="tooltip commonPropertyAxle__prop">
                    {" "}
                    <span className="tooltipText  commonPropertyAxle__description">
                      Уникальный идентификатор оси
                    </span>{" "}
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
                          Вес (кг):{" "}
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
                        </span>{" "}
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
                        {"{"}name{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>{" "}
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
                        </span>{" "}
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
                        {"{"}name{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>{" "}
                        {"{"}role{"}"}{" "}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="wheel wheel_spare vehicle__wheel">
              <div className="wheel__commonProperty commonPropertyWheel">
                <h2 className="commonPropertyWheel__title titleWheel">
                  Запасное колесо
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
                    </span>{" "}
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
                    </span>{" "}
                    {"{"}name{"}"}
                  </div>
                  <div className="tooltip commonPropertySensor__prop">
                    {" "}
                    <span className="tooltipText commonPropertySensor__description">
                      Роль (MASTER или SLAVE)
                    </span>{" "}
                    {"{"}role{"}"}{" "}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="vehicle wholeVehicle__vehicle vehicle_trailer">
            <div className="vehicle__commonProperty commonPropertyVehicle">
              <h2 className="commonPropertyVehicle__title titleVehicle">
                {"{"}vihicleName(vehicle_conf.vehicleConfig.vehicle.type)
                {"}"}{" "}
              </h2>
              <div className="tooltip commonPropertyVehicle__prop">
                {" "}
                <span className="tooltipText commonPropertyVehicle__description">
                  Уникальный идентификатор ТС
                </span>{" "}
                {"{"}vehicle_conf.whicleConf.vehicle.id{"}"}{" "}
              </div>
              <div className="tooltip commonPropertyVehicle__prop">
                {" "}
                <span className="tooltipText commonPropertyVehicle__description">
                  Название транспортного средства
                </span>{" "}
                {"{"}vehicle_conf.whicleConf.vehicle.name{"}"}{" "}
                <div className="commonPropertyVehicle__changeProp">
                  {" "}
                  <button className="changeProp__button changeProp__button_change">
                    Изменть
                  </button>
                  <form className="changeProp__form">
                    {" "}
                    <label className="changeProp__label">
                      <input className="changeProp__input" type="text" />
                      Название транспортного средства
                    </label>{" "}
                    <button className="changeProp__button changeProp__button_save">
                      Сохранить
                    </button>{" "}
                    <button className="changeProp__button changeProp__button_cansel">
                      Отменить
                    </button>{" "}
                  </form>
                </div>
              </div>
              <div className="tooltip commonPropertyVehicle__prop">
                {" "}
                <span className="tooltipText commonPropertyVehicle__description">
                  Государственный номер
                </span>
                {"{"}vehicle_conf.whicleConf.vehicle.num{"}"}{" "}
                <div className="commonPropertyVehicle__changeProp">
                  <button className="changeProp__button changeProp__button_change">
                    Изменть
                  </button>
                  <form className="changeProp__form">
                    {" "}
                    <label className="changeProp__label">
                      <input className="changeProp__input" type="text" />
                      Государственный номер
                    </label>{" "}
                    <button className="changeProp__button changeProp__button_save">
                      Сохранить
                    </button>{" "}
                    <button className="changeProp__button changeProp__button_cansel">
                      Отменить
                    </button>{" "}
                  </form>
                </div>
              </div>
              <div className="tooltip commonPropertyVehicle__prop">
                {" "}
                <span className="tooltipText commonPropertyVehicle__description">
                  Тип транспортного средства
                </span>
                {"{"}vehicle_conf.vehicleConfig.vehicle.type{"}"}{" "}
              </div>
              <div className="tooltip commonPropertyVehicle__prop">
                {" "}
                <span className="tooltipText commonPropertyVehicle__description">
                  Произвольное описание траспортного средства
                </span>{" "}
                {"{"}vehicle_conf.vehicleConfig.vehicle.description{"}"}{" "}
                <div className="commonPropertyVehicle__changeProp">
                  {" "}
                  <button className="changeProp__button changeProp__button_change">
                    Изменть
                  </button>
                  <form className="changeProp__form">
                    {" "}
                    <label className="changeProp__label">
                      <input className="changeProp__input" type="text" />
                      Произвольное описание траспортного средства
                    </label>{" "}
                    <button className="changeProp__button changeProp__button_save">
                      Сохранить
                    </button>{" "}
                    <button className="changeProp__button changeProp__button_cansel">
                      Отменить
                    </button>{" "}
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
                    <span className="tooltip-textlogs__description">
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
              <div className="gaParams gaParams__pressure vehicle__gaParams">
                <h3 className="gaParams__title">
                  Для сервиса "Давление в шинах"
                </h3>
                <div className="tooltip gaParams__prop">
                  {" "}
                  <span className="tooltipText gaParams__description">
                    Рабочий диапазон давления: min
                  </span>{" "}
                  {"{"}workRange.pressure.min{"}"}{" "}
                </div>
                <div className="tooltip gaParams__prop">
                  {" "}
                  <span className="tooltipText gaParams__description">
                    Рабочий диапазон давления: max{" "}
                  </span>{" "}
                  {"{"}workRange.pressure.max{"}"}{" "}
                </div>
                <div className="tooltip gaParams__prop">
                  {" "}
                  <span className="tooltipText gaParams__description">
                    Рабочий диапазон температуры: min
                  </span>{" "}
                  {"{"}workRange.temperature.min{"}"}{" "}
                </div>
                <div className="tooltip gaParams__prop">
                  {" "}
                  <span className="tooltipText gaParams__description">
                    Рабочий диапазон тепмпературы: max
                  </span>{" "}
                  {"{"}workRange.temperature.max{"}"}{" "}
                </div>
                <div className="tooltip gaParams__prop">
                  {" "}
                  <span className="tooltipText gaParams__description">
                    Критический порог давления: превышение (аварийная
                    сигнализация)
                  </span>{" "}
                  {"{"}critically.pressure{"}"}{" "}
                </div>
                <div className="tooltip gaParams__prop">
                  {" "}
                  <span className="tooltipText gaParams__description">
                    Критический порог тепмпературы: превышение (аварийная
                    сигнализация){" "}
                  </span>{" "}
                  {"{"}critically.temperature{"}"}{" "}
                </div>
                <div className="tooltip gaParams__prop">
                  {" "}
                  <span className="tooltipText gaParams__description">
                    Незначительное отклонение давления: превышение
                    (предупреждение)
                  </span>{" "}
                  {"{"}insignificantly.pressure{"}"}{" "}
                </div>
                <div className="tooltip gaParams__prop">
                  {" "}
                  <span className="tooltipText gaParams__description">
                    Незначительное отклонение тепмпературы: превышение
                    (предупреждение)
                  </span>{" "}
                  {"{"}insignificantly.temperature{"}"}{" "}
                </div>
              </div>
              <div className="gaParams gaParams__relay">
                <h3 className="gaParams__title">
                  При использовании ретрансляторов
                </h3>
                <div className="tooltip gaParams__prop">
                  {" "}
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
              </div>
            </div>
            <div className="circuit vehicle__circuit">
              <div className="circuit__commonProperty commonPropertyCircuit">
                <h2 className="commonPropertyCircuit__title titleCircuit">
                  Контур
                </h2>
                <div className="tooltip commonPropertyCircuit__prop">
                  {" "}
                  <span className="tooltipText commonPropertyCircuit__description">
                    Уникальный идентификатор контура
                  </span>{" "}
                  {"{"}id{"}"}{" "}
                </div>
                <div className="tooltip  commonPropertyCircuit__prop">
                  {" "}
                  <span className="tooltipText commonPropertyCircuit__description">
                    Номер контура
                  </span>{" "}
                  {"{"}num{"}"}
                </div>
                <div className="tooltip  commonPropertyCircuit__prop">
                  {" "}
                  <span className="tooltipText commonPropertyCircuit__description">
                    Тип подвески: AIR (пневмо), SPRING (рессорная)
                  </span>{" "}
                  {"{"}suspension{"}"}{" "}
                </div>
                <div className="gaParams__load gaParams circuit__gaParams">
                  <h3 className="gaParams__title">
                    Для сервиса "Нагрузка на ось
                  </h3>
                  <div className="tooltip gaParams__prop">
                    {" "}
                    <span className="tooltipText gaParams__description">
                      Давление (кПа) в контуре при пустом TC
                    </span>{" "}
                    {"{"}circuitParams:empty{"}"}{" "}
                  </div>
                  <div className="tooltip gaParams__prop">
                    {" "}
                    <span className="tooltipText gaParams__description">
                      Давление (кПа) в контуре при нагруженном TC
                    </span>{" "}
                    {"{"}circuitParams:loaded{"}"}{" "}
                  </div>
                  <div className="logs gaParams__logs">
                    <h4 className="logs__title">
                      Лог для сервиса "Нагрузка на ось"
                    </h4>
                    <div className="tooltip logs__prop">
                      {" "}
                      <span className="tooltipText logs__description">
                        Давление:{" "}
                      </span>{" "}
                      {"{"}
                      {"}"}{" "}
                    </div>
                    <div className="tooltip logs__prop">
                      {" "}
                      <span className="tooltipText logs__description">
                        Батарея:
                      </span>{" "}
                      {"{"}
                      {"}"}{" "}
                    </div>
                    <div className="tooltip logs__prop">
                      {" "}
                      <span className="tooltipText logs__description">
                        Температура:{" "}
                      </span>{" "}
                      {"{"}
                      {"}"}{" "}
                    </div>
                    <div className="tooltip logs__prop">
                      {" "}
                      <span className="tooltipText logs__description">
                        RSSI
                      </span>{" "}
                      {"{"}
                      {"}"}{" "}
                    </div>
                    <div className="tooltip logs__prop">
                      {" "}
                      <span className="tooltipText logs__description">
                        Статус
                      </span>{" "}
                      {"{"}
                      {"}"}{" "}
                    </div>
                  </div>
                </div>
              </div>
              <div className="sensor sensor_al sensor_left">
                <div className="sensor__commonProperty">
                  <h2 className="commonPropertySensor__title titleSensor">
                    Датчик "Нагрузка на ось"
                  </h2>
                  <div className="tooltip commonPropertySensor__prop">
                    {" "}
                    <span className="tooltipText commonPropertySensor__description">
                      Идентификатор датчика
                    </span>{" "}
                    {"{"}idSensor{"}"}{" "}
                  </div>
                  <div className="tooltip commonPropertySensor__prop">
                    {" "}
                    <span className="tooltipText commonPropertySensor__description">
                      MAC-адрес датчика ALS
                    </span>{" "}
                    {"{"}FF:FF:FE:F9:10:AA{"}"}{" "}
                  </div>
                  <div className="tooltip commonPropertySensor__prop">
                    {" "}
                    <span className="tooltipText">Имя датчика</span> {"{"}name
                    {"}"}{" "}
                  </div>
                  <div className="tooltip commonPropertySensor__prop">
                    {" "}
                    <span className="tooltipText commonPropertySensor__description">
                      Роль (MASTER или SLAVE)
                    </span>{" "}
                    {"{"}role{"}"}{" "}
                  </div>
                </div>
              </div>
              <div className="sensor sensor_al sensor_right">
                <div className="sensor__commonProperty">
                  <h2 className="commonPropertySensor__title titleSensor">
                    Датчик "Нагрузка на ось"
                  </h2>
                  <div className="tooltip commonPropertySensor__prop">
                    {" "}
                    <span className="tooltipText commonPropertySensor__description">
                      Идентификатор датчика
                    </span>{" "}
                    {"{"}idSensor{"}"}{" "}
                  </div>
                  <div className="tooltip commonPropertySensor__prop">
                    {" "}
                    <span className="tooltipText commonPropertySensor__description">
                      MAC-адрес датчика ALS
                    </span>{" "}
                    {"{"}FF:FF:FE:F9:10:AA{"}"}{" "}
                  </div>
                  <div className="tooltip commonPropertySensor__prop">
                    {" "}
                    <span className="tooltipText commonPropertySensor__description">
                      Имя датчика
                    </span>{" "}
                    {"{"}name{"}"}
                  </div>
                  <div className="tooltip commonPropertySensor__prop">
                    {" "}
                    <span className="tooltipText commonPropertySensor__description">
                      Роль (MASTER или SLAVE)
                    </span>{" "}
                    {"{"}role{"}"}{" "}
                  </div>
                </div>
              </div>
              <div className="axle circuit__axle">
                <div className="axle__commonProperty commonPropertyAxle">
                  <h2 className="commonPropertyAxle__title commonPropertyAxle">
                    Ось
                  </h2>
                  <div className="tooltip commonPropertyAxle__prop">
                    {" "}
                    <span className="tooltipText  commonPropertyAxle__description">
                      Уникальный идентификатор оси
                    </span>{" "}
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
                          Вес (кг):{" "}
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
                        </span>{" "}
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
                        {"{"}name{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>{" "}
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
                        </span>{" "}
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
                        {"{"}name{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>{" "}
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
                        </span>{" "}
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
                        {"{"}name{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>{" "}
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
                        </span>{" "}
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
                        {"{"}name{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>{" "}
                        {"{"}role{"}"}{" "}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="axle circuit__axle">
                <div className="axle__commonProperty commonPropertyAxle">
                  <h2 className="commonPropertyAxle__title commonPropertyAxle">
                    Ось
                  </h2>
                  <div className="tooltip commonPropertyAxle__prop">
                    {" "}
                    <span className="tooltipText  commonPropertyAxle__description">
                      Уникальный идентификатор оси
                    </span>{" "}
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
                          Вес (кг):{" "}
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
                        </span>{" "}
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
                        {"{"}name{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>{" "}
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
                        </span>{" "}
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
                        {"{"}name{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>{" "}
                        {"{"}role{"}"}{" "}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="axle circuit__axle">
                <div className="axle__commonProperty commonPropertyAxle">
                  <h2 className="commonPropertyAxle__title commonPropertyAxle">
                    Ось
                  </h2>
                  <div className="tooltip commonPropertyAxle__prop">
                    {" "}
                    <span className="tooltipText  commonPropertyAxle__description">
                      Уникальный идентификатор оси
                    </span>{" "}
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
                          Вес (кг):{" "}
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
                        </span>{" "}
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
                        {"{"}name{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>{" "}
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
                        </span>{" "}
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
                        {"{"}name{"}"}{" "}
                      </div>
                      <div className="tooltip commonPropertySensor__prop">
                        {" "}
                        <span className="tooltipText commonPropertySensor__description">
                          Роль (MASTER или SLAVE)
                        </span>{" "}
                        {"{"}role{"}"}{" "}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="wheel wheel_spare vehicle__wheel">
              <div className="wheel__commonProperty commonPropertyWheel">
                <h2 className="commonPropertyWheel__title titleWheel">
                  Запасное колесо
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
                    </span>{" "}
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
                    </span>{" "}
                    {"{"}name{"}"}
                  </div>
                  <div className="tooltip commonPropertySensor__prop">
                    {" "}
                    <span className="tooltipText commonPropertySensor__description">
                      Роль (MASTER или SLAVE)
                    </span>{" "}
                    {"{"}role{"}"}{" "}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default function Logs() {
  const { id } = useParams();
  const context = useContextHook();
  const navigate = useNavigate();
  const accessToken = storage.localLoadData("accessToken");
  const [data, setData] = useState();
  const [error, setError] = useState();
  const [loading, setLoading] = useState(false);
  if (accessToken) {
    useEffect(() => {
      setLoading(true);
      const signal = AbortSignal.timeout(1000 * 10); // задержка 10 sec
      fetch(`${webProtocol}://${domen}:${port}/api/web/logs/${id}`, {
        method: "POST",
        body: null,
        headers: new Headers({
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        }),
        signal,
      })
        .then((data) => data.json())
        .then(setData)
        .then(() => setLoading(false))
        .catch((e) => {
          console.log(e);
          setError(e);
        });
    }, []);
    if (loading) return <Spinner />;
    if (error) return <Error />;
    if (!data) return <Error />;
    return <LogsWithData data={data} />;
  }
  const refreshToken = storage.localLoadData("refreshToken");
  if (refreshToken) return <GetNewAccessToken />;
  useEffect(() => {
    navigate("/");
  });
}
