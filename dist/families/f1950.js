import {createElement} from "react";
import {LinearBuildingsHouseCelcius} from "../icons/LinearBuildingsHouseCelcius.js";
const styles={linear:LinearBuildingsHouseCelcius};
function HouseCelcius({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HouseCelcius};
