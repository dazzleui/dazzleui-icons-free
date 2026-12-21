import {createElement} from "react";
import {LinearArrowsFlipForward} from "../icons/LinearArrowsFlipForward.js";
const styles={linear:LinearArrowsFlipForward};
function FlipForward({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FlipForward};
