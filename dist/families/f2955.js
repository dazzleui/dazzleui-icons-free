import {createElement} from "react";
import {LinearMediaPlaybackCompress} from "../icons/LinearMediaPlaybackCompress.js";
const styles={linear:LinearMediaPlaybackCompress};
function Compress({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Compress};
