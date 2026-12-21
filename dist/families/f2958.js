import {createElement} from "react";
import {LinearMediaPlaybackExpandAlt} from "../icons/LinearMediaPlaybackExpandAlt.js";
const styles={linear:LinearMediaPlaybackExpandAlt};
function ExpandAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ExpandAlt};
