import {createElement} from "react";
import {LinearWeatherWaterArrowUp} from "../icons/LinearWeatherWaterArrowUp.js";
const styles={linear:LinearWeatherWaterArrowUp};
function WaterArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WaterArrowUp};
