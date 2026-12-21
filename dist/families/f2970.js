import {createElement} from "react";
import {LinearMediaPlaybackVolumeOff} from "../icons/LinearMediaPlaybackVolumeOff.js";
const styles={linear:LinearMediaPlaybackVolumeOff};
function VolumeOff({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {VolumeOff};
