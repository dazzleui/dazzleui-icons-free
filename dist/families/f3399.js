import {createElement} from "react";
import {LinearWeatherCloud} from "../icons/LinearWeatherCloud.js";
const styles={linear:LinearWeatherCloud};
function Cloud({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Cloud};
