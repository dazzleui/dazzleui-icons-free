import {createElement} from "react";
import {LinearMediaPlaybackBackward} from "../icons/LinearMediaPlaybackBackward.js";
const styles={linear:LinearMediaPlaybackBackward};
function Backward({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Backward};
