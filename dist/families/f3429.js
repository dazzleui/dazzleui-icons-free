import {createElement} from "react";
import {LinearWeatherTemperatureList} from "../icons/LinearWeatherTemperatureList.js";
const styles={linear:LinearWeatherTemperatureList};
function TemperatureList({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TemperatureList};
