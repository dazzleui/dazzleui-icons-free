import {createElement} from "react";
import {LinearMediaPlaybackCompressAlt2} from "../icons/LinearMediaPlaybackCompressAlt2.js";
const styles={linear:LinearMediaPlaybackCompressAlt2};
function CompressAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CompressAlt2};
