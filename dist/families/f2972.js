import {createElement} from "react";
import {LinearMediaPlaybackVolumeXmark} from "../icons/LinearMediaPlaybackVolumeXmark.js";
const styles={linear:LinearMediaPlaybackVolumeXmark};
function VolumeXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {VolumeXmark};
