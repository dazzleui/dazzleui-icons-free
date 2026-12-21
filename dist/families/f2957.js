import {createElement} from "react";
import {LinearMediaPlaybackExpandAlt2} from "../icons/LinearMediaPlaybackExpandAlt2.js";
const styles={linear:LinearMediaPlaybackExpandAlt2};
function ExpandAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ExpandAlt2};
