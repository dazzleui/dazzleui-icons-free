import {createElement} from "react";
import {LinearTextFormattingLockHashtag} from "../icons/LinearTextFormattingLockHashtag.js";
const styles={linear:LinearTextFormattingLockHashtag};
function LockHashtag({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LockHashtag};
