import {createElement} from "react";
import {LinearWeatherTemperatureSun} from "../icons/LinearWeatherTemperatureSun.js";
const styles={linear:LinearWeatherTemperatureSun};
function TemperatureSun({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TemperatureSun};
