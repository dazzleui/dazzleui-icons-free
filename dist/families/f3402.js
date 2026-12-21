import {createElement} from "react";
import {LinearWeatherDropletDegree} from "../icons/LinearWeatherDropletDegree.js";
const styles={linear:LinearWeatherDropletDegree};
function DropletDegree({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DropletDegree};
