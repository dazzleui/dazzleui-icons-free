import {createElement} from "react";
import {LinearWeatherTemperatureHalf} from "../icons/LinearWeatherTemperatureHalf.js";
const styles={linear:LinearWeatherTemperatureHalf};
function TemperatureHalf({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TemperatureHalf};
