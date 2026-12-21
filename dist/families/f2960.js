import {createElement} from "react";
import {LinearMediaPlaybackExpand} from "../icons/LinearMediaPlaybackExpand.js";
const styles={linear:LinearMediaPlaybackExpand};
function Expand({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Expand};
