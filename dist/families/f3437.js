import {createElement} from "react";
import {LinearWeatherWater} from "../icons/LinearWeatherWater.js";
const styles={linear:LinearWeatherWater};
function Water({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Water};
