import {createElement} from "react";
import {LinearArrowsArrowUpRightFromSquare} from "../icons/LinearArrowsArrowUpRightFromSquare.js";
const styles={linear:LinearArrowsArrowUpRightFromSquare};
function ArrowUpRightFromSquare({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowUpRightFromSquare};
