import {createElement} from "react";
import {LinearMapsTrafficLightStop} from "../icons/LinearMapsTrafficLightStop.js";
const styles={linear:LinearMapsTrafficLightStop};
function TrafficLightStop({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TrafficLightStop};
