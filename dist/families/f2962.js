import {createElement} from "react";
import {LinearMediaPlaybackPause} from "../icons/LinearMediaPlaybackPause.js";
const styles={linear:LinearMediaPlaybackPause};
function Pause({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Pause};
