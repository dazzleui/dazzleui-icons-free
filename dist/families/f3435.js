import {createElement} from "react";
import {LinearWeatherWaterArrowDown} from "../icons/LinearWeatherWaterArrowDown.js";
const styles={linear:LinearWeatherWaterArrowDown};
function WaterArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WaterArrowDown};
