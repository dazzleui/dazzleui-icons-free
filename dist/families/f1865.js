import {createElement} from "react";
import {LinearArrowsLoop} from "../icons/LinearArrowsLoop.js";
const styles={linear:LinearArrowsLoop};
function Loop({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Loop};
