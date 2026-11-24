import { vehicleNameList } from "./../config.json";
import getContent from './getContent.js'
export default function getVehicleName (type) {
    return getContent(vehicleNameList[type]?.contentCode ?? "41")
}