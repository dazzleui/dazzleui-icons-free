import {createElement} from "react";
import {LinearMediaPlaybackVolumeMax} from "../icons/LinearMediaPlaybackVolumeMax.js";
const styles={linear:LinearMediaPlaybackVolumeMax};
function VolumeMax({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {VolumeMax};
