import {createElement} from "react";
import {LinearEditingSquarePen} from "../icons/LinearEditingSquarePen.js";
const styles={linear:LinearEditingSquarePen};
function SquarePen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquarePen};
