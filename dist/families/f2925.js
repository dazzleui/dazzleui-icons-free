import {createElement} from "react";
import {LinearMapsMagnet} from "../icons/LinearMapsMagnet.js";
const styles={linear:LinearMapsMagnet};
function Magnet({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Magnet};
