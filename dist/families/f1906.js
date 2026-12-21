import {createElement} from "react";
import {LinearAutomotiveMoped} from "../icons/LinearAutomotiveMoped.js";
const styles={linear:LinearAutomotiveMoped};
function Moped({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Moped};
