import {createElement} from "react";
import {LinearBuildingsHouseChimneyFloor} from "../icons/LinearBuildingsHouseChimneyFloor.js";
const styles={linear:LinearBuildingsHouseChimneyFloor};
function HouseChimneyFloor({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HouseChimneyFloor};
