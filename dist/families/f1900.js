import {createElement} from "react";
import {LinearAutomotiveDrone} from "../icons/LinearAutomotiveDrone.js";
const styles={linear:LinearAutomotiveDrone};
function Drone({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Drone};
