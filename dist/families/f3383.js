import {createElement} from "react";
import {LinearWeatherCircleHeat} from "../icons/LinearWeatherCircleHeat.js";
const styles={linear:LinearWeatherCircleHeat};
function CircleHeat({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleHeat};
