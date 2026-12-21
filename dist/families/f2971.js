import {createElement} from "react";
import {LinearMediaPlaybackVolumePlus} from "../icons/LinearMediaPlaybackVolumePlus.js";
const styles={linear:LinearMediaPlaybackVolumePlus};
function VolumePlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {VolumePlus};
