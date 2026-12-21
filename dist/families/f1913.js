import {createElement} from "react";
import {LinearAutomotiveTruck} from "../icons/LinearAutomotiveTruck.js";
const styles={linear:LinearAutomotiveTruck};
function Truck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Truck};
