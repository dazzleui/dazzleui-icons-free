import {createElement} from "react";
import {LinearBuildingsHouseWater} from "../icons/LinearBuildingsHouseWater.js";
const styles={linear:LinearBuildingsHouseWater};
function HouseWater({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HouseWater};
