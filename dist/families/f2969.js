import {createElement} from "react";
import {LinearMediaPlaybackVolumeMinus} from "../icons/LinearMediaPlaybackVolumeMinus.js";
const styles={linear:LinearMediaPlaybackVolumeMinus};
function VolumeMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {VolumeMinus};
