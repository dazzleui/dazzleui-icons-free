import {createElement} from "react";
import {LinearMediaPlaybackPlusMinus} from "../icons/LinearMediaPlaybackPlusMinus.js";
const styles={linear:LinearMediaPlaybackPlusMinus};
function PlusMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PlusMinus};
