import {createElement} from "react";
import {LinearMediaPlaybackPlay} from "../icons/LinearMediaPlaybackPlay.js";
const styles={linear:LinearMediaPlaybackPlay};
function Play({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Play};
