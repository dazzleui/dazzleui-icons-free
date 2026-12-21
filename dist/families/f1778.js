import {createElement} from "react";
import {LinearArrowsArrowNarrowLeftAlignment} from "../icons/LinearArrowsArrowNarrowLeftAlignment.js";
const styles={linear:LinearArrowsArrowNarrowLeftAlignment};
function ArrowNarrowLeftAlignment({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowNarrowLeftAlignment};
