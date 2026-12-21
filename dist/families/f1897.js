import {createElement} from "react";
import {LinearAutomotiveBus} from "../icons/LinearAutomotiveBus.js";
const styles={linear:LinearAutomotiveBus};
function AutomotiveBus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {AutomotiveBus};
