import {createElement} from "react";
import {LinearMediaPlaybackCircleStop} from "../icons/LinearMediaPlaybackCircleStop.js";
const styles={linear:LinearMediaPlaybackCircleStop};
function CircleStop({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleStop};
