import {createElement} from "react";
import {LinearMapsTrafficLight} from "../icons/LinearMapsTrafficLight.js";
const styles={linear:LinearMapsTrafficLight};
function TrafficLight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TrafficLight};
