import {createElement} from "react";
import {LinearMapsSearchPlus} from "../icons/LinearMapsSearchPlus.js";
const styles={linear:LinearMapsSearchPlus};
function SearchPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SearchPlus};
