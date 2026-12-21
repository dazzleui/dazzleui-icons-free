import {createElement} from "react";
import {LinearMediaPlaybackScrubber} from "../icons/LinearMediaPlaybackScrubber.js";
const styles={linear:LinearMediaPlaybackScrubber};
function Scrubber({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Scrubber};
