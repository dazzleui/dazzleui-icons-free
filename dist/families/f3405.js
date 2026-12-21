import {createElement} from "react";
import {LinearWeatherDroplets} from "../icons/LinearWeatherDroplets.js";
const styles={linear:LinearWeatherDroplets};
function Droplets({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Droplets};
