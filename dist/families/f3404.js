import {createElement} from "react";
import {LinearWeatherDroplet} from "../icons/LinearWeatherDroplet.js";
const styles={linear:LinearWeatherDroplet};
function Droplet({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Droplet};
