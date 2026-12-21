import {createElement} from "react";
import {LinearBuildingsHouseChimneyBlank} from "../icons/LinearBuildingsHouseChimneyBlank.js";
const styles={linear:LinearBuildingsHouseChimneyBlank};
function HouseChimneyBlank({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HouseChimneyBlank};
