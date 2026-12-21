import {createElement} from "react";
import {LinearArrowsArrowDown91} from "../icons/LinearArrowsArrowDown91.js";
const styles={linear:LinearArrowsArrowDown91};
function ArrowDown91({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowDown91};
