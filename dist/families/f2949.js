import {createElement} from "react";
import {LinearMediaPlaybackCirclePlay} from "../icons/LinearMediaPlaybackCirclePlay.js";
const styles={linear:LinearMediaPlaybackCirclePlay};
function CirclePlay({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CirclePlay};
