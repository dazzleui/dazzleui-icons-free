import {createElement} from "react";
import {LinearWeatherTemperatureFull} from "../icons/LinearWeatherTemperatureFull.js";
const styles={linear:LinearWeatherTemperatureFull};
function TemperatureFull({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TemperatureFull};
