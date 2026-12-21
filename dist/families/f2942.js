import {createElement} from "react";
import {LinearMapsTrafficLightSlow} from "../icons/LinearMapsTrafficLightSlow.js";
const styles={linear:LinearMapsTrafficLightSlow};
function TrafficLightSlow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TrafficLightSlow};
