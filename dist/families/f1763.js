import {createElement} from "react";
import {LinearArrowsArrowDownToSquare} from "../icons/LinearArrowsArrowDownToSquare.js";
const styles={linear:LinearArrowsArrowDownToSquare};
function ArrowDownToSquare({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowDownToSquare};
