import {createElement} from "react";
import {LinearWeatherSunDust} from "../icons/LinearWeatherSunDust.js";
const styles={linear:LinearWeatherSunDust};
function SunDust({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SunDust};
