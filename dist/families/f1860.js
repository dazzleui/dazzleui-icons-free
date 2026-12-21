import {createElement} from "react";
import {LinearArrowsFlipBackward} from "../icons/LinearArrowsFlipBackward.js";
const styles={linear:LinearArrowsFlipBackward};
function FlipBackward({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FlipBackward};
