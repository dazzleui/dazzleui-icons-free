import {createElement} from "react";
import {LinearArrowsArrowNarrowDownMove} from "../icons/LinearArrowsArrowNarrowDownMove.js";
const styles={linear:LinearArrowsArrowNarrowDownMove};
function ArrowNarrowDownMove({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowNarrowDownMove};
