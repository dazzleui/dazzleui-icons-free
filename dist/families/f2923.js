import {createElement} from "react";
import {LinearMapsLocationPlus} from "../icons/LinearMapsLocationPlus.js";
const styles={linear:LinearMapsLocationPlus};
function LocationPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LocationPlus};
