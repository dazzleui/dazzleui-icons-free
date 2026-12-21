import {createElement} from "react";
import {LinearArrowsArrowNarrowTopAlignment} from "../icons/LinearArrowsArrowNarrowTopAlignment.js";
const styles={linear:LinearArrowsArrowNarrowTopAlignment};
function ArrowNarrowTopAlignment({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowNarrowTopAlignment};
