import {createElement} from "react";
import {LinearBuildingsHouseShield} from "../icons/LinearBuildingsHouseShield.js";
const styles={linear:LinearBuildingsHouseShield};
function HouseShield({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HouseShield};
