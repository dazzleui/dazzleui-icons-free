import {createElement} from "react";
import {LinearWeatherMoonCloud} from "../icons/LinearWeatherMoonCloud.js";
const styles={linear:LinearWeatherMoonCloud};
function MoonCloud({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MoonCloud};
