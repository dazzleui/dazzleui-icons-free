import {createElement} from "react";
import {LinearWeatherTemperatureSnow} from "../icons/LinearWeatherTemperatureSnow.js";
const styles={linear:LinearWeatherTemperatureSnow};
function TemperatureSnow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TemperatureSnow};
