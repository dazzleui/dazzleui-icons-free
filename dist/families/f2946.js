import {createElement} from "react";
import {LinearMediaPlaybackBackwardStep} from "../icons/LinearMediaPlaybackBackwardStep.js";
const styles={linear:LinearMediaPlaybackBackwardStep};
function BackwardStep({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BackwardStep};
