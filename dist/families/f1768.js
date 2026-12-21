import {createElement} from "react";
import {LinearArrowsArrowNarrowBottomAlignment} from "../icons/LinearArrowsArrowNarrowBottomAlignment.js";
const styles={linear:LinearArrowsArrowNarrowBottomAlignment};
function ArrowNarrowBottomAlignment({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowNarrowBottomAlignment};
