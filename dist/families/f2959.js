import {createElement} from "react";
import {LinearMediaPlaybackExpandWide} from "../icons/LinearMediaPlaybackExpandWide.js";
const styles={linear:LinearMediaPlaybackExpandWide};
function ExpandWide({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ExpandWide};
